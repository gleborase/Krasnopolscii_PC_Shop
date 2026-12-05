import { Link } from "react-router-dom";
import ProductPrice from "./ProductPrice";

function ProductCard({
  title,
  category,
  image,
  price,
  path,
  inStock = true,
  linkState,
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-400/40 bg-gray-50 shadow-lg shadow-black/30 transition duration-200 hover:border-emerald-800/60">
      <Link to={path} state={linkState} className="block overflow-hidden">
        <div className="relative aspect-square">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          {!inStock && (
            <span className="absolute left-3 top-3 rounded-full bg-gray-900/80 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white">
              Нет в наличии
            </span>
          )}
        </div>
      </Link>

      <div className="space-y-3 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-600">
          {category}
        </p>

        <Link
          to={path}
          state={linkState}
          className="block text-lg font-semibold leading-7 text-gray-900 hover:text-emerald-900"
        >
          {title}
        </Link>

        <div className="flex items-center justify-between gap-3">
          <ProductPrice price={price} />
          <span
            className={
              inStock
                ? "text-sm font-semibold text-emerald-400"
                : "text-sm font-semibold text-amber-400"
            }
          >
            {inStock ? "В наличии" : "Под заказ"}
          </span>
        </div>

        <Link
          to={path}
          state={linkState}
          className="inline-flex items-center rounded-lg border border-gray-400/50 px-4 py-2.5 text-base font-medium text-gray-800 transition-colors hover:border-emerald-900 hover:text-emerald-900"
        >
          Подробнее
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;