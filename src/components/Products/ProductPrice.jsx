import { formatPrice } from "../../utils/formatPrice";

const sizes = {
  card: "text-2xl font-bold",
  page: "text-4xl font-bold",
};

function ProductPrice({ price, size = "card" }) {
  return (
    <span className={`${sizes[size]} text-gray-950`}>
      {formatPrice(price)}
    </span>
  );
}

export default ProductPrice;