import type { Product } from "../types/product";
import { useCart } from "../context/CartContext";

type Props = {
  product: Product;
};

export function ProductCard({ product }: Props) {
  const { addItem } = useCart();

  const handleAdd = () => {
    if (!product.stockAvailable) return;
    void addItem(product.id, 1);
  };

  return (
    <article className="product-card">
      <img
        src={product.imgUrl}
        alt={product.name}
        className="product-card__image"
      />
      <h2 className="product-card__title">{product.name}</h2>
      <p className="product-card__description">{product.description}</p>
      <div className="product-card__footer">
        <div>
          <div className="product-card__price">
            R{product.price.toFixed(2)}
          </div>
          <span
            className={
              product.stockAvailable
                ? "product-card__badge"
                : "product-card__badge product-card__badge--out"
            }
          >
            {product.stockAvailable ? "In stock" : "Out of stock"}
          </span>
        </div>
        <button
          className="product-card__button"
          disabled={!product.stockAvailable}
          onClick={handleAdd}
        >
          {product.stockAvailable ? "Add to cart" : "Out of stock"}
        </button>
      </div>
    </article>
  );
}
