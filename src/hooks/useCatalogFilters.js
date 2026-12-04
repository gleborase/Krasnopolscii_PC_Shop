import { useReducer } from "react";

const initialFilters = {
  categories: [],
  brands: [],
  minPrice: "",
  maxPrice: "",
  inStockOnly: false,
  popularOnly: false,
  sortType: "default",
  page: 1,
};

function toggle(list, value) {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

function applyFilterAction(state, action) {
  switch (action.type) {
    case "toggleCategory":
      return { ...state, categories: toggle(state.categories, action.value) };
    case "toggleBrand":
      return { ...state, brands: toggle(state.brands, action.value) };
    case "setMinPrice":
      return { ...state, minPrice: action.value };
    case "setMaxPrice":
      return { ...state, maxPrice: action.value };
    case "setInStockOnly":
      return { ...state, inStockOnly: action.value };
    case "setPopularOnly":
      return { ...state, popularOnly: action.value };
    case "setSortType":
      return { ...state, sortType: action.value };
    default:
      return state;
  }
}

function filtersReducer(state, action) {
  if (action.type === "setPage") return { ...state, page: action.value };
  if (action.type === "reset") return initialFilters;

  const next = applyFilterAction(state, action);
  return next === state ? state : { ...next, page: 1 };
}

export function getActiveCount(filters) {
  return (
    filters.categories.length +
    filters.brands.length +
    (filters.minPrice !== "" ? 1 : 0) +
    (filters.maxPrice !== "" ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.popularOnly ? 1 : 0)
  );
}

export function useCatalogFilters(initialValues = {}) {
  const [filters, dispatch] = useReducer(
    filtersReducer,
    initialValues,
    (values) => ({
      ...initialFilters,
      ...values,
      categories: Array.isArray(values.categories) ? values.categories : [],
      brands: Array.isArray(values.brands) ? values.brands : [],
    }),
  );

  return { filters, dispatch, activeCount: getActiveCount(filters) };
}