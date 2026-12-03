import { formatPrice } from "../../utils/formatPrice";

function ProductPrice({ price }) {
  return (
    <span className="text-lg font-medium text-gray-950">
      {formatPrice(price)}
    </span>
  );
}

export default ProductPrice;
