import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useProduct } from "../hooks/useProduct";
import ProductPrice from "../components/Products/ProductPrice";
import ProductPageSkeleton from "../components/UI/ProductPageSkeleton";
import ErrorMessage from "../components/UI/ErrorMessage";
import { useCategories } from "../hooks/useCategories";
import { getCategoryName } from "../utils/productCategories";

function ProductPage() {
  const { id } = useParams();
  const location = useLocation();
  const {
    product,
    isLoading: isProductLoading,
    isNotFound,
    error: productError,
    refetch: refetchProduct,
  } = useProduct(id);
  const categoryData = useCategories();
  const isLoading = isProductLoading || categoryData.isLoading;
  const error = productError ?? categoryData.error;

  function retryLoading() {
    refetchProduct();
    categoryData.refetch();
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <Link
        to={location.state?.from ?? "/products"}
        state={
          location.state?.catalogFilters
            ? { catalogFilters: location.state.catalogFilters }
            : undefined
        }
        className="mb-6 inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-950"
      >
        <ArrowLeft className="size-4" />В каталог
      </Link>

      {isLoading ? (
        <ProductPageSkeleton />
      ) : isNotFound ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <h1 className="text-2xl font-semibold text-gray-900">Товар не найден</h1>
          <p className="mt-2 text-sm text-gray-500">
            Товара с номером {id} нет в каталоге.
          </p>
        </div>
      ) : error ? (
        <ErrorMessage message={error} onRetry={retryLoading} />
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          <img
            src={product.image}
            alt={product.title}
            className="aspect-square w-full rounded-xl bg-white object-contain"
          />

          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.15em] text-gray-500">
              {getCategoryName(product.categoryId, categoryData.categories)}
            </p>
            <h1 className="text-3xl font-semibold text-gray-900">{product.title}</h1>
            <ProductPrice price={product.price} />
            <p
              className={`text-sm font-medium ${
                product.inStock ? "text-emerald-400" : "text-gray-500"
              }`}
            >
              {product.inStock ? "В наличии" : "Нет в наличии"}
            </p>
            <p className="mt-2 text-sm text-gray-500">{product.description}</p>
            <button
              type="button"
              disabled={!product.inStock}
              className="mt-4 w-fit rounded-lg bg-emerald-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-emerald-900"
            >
              В корзину
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProductPage;