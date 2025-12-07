import { useCart } from "../context/CartContext";

export function CartDrawer() {
  const { cart, isLoading, updateItem, checkout } = useCart(); 

  if (isLoading) return <aside className="cart">Loading cart…</aside>;

  if (!cart || cart.items.length === 0) {
    return (
      <aside className="cart">
        <h2>Your cart</h2>
        <p className="cart__empty">You haven&apos;t added anything yet.</p>
      </aside>
    );
  }

  return (
    <aside className="cart">
      <h2>Your cart</h2>
      <p className="cart__tagline">Adjust quantities or remove items.</p>
      <ul className="cart__items">
        {cart.items.map((item) => (
          <li key={item.product.id} className="cart__item">
            <span className="cart__item-name">{item.product.name}</span>
            <div className="cart__item-controls">
              <input
                type="number"
                min={0}
                className="cart__item-qty"
                value={item.quantity}
                onChange={(e) =>
                  updateItem(item.product.id, Number(e.target.value))
                }
              />
            </div>
            <span className="cart__item-price">
              R{(item.product.price * item.quantity).toFixed(2)}
            </span>
          </li>
        ))}
      </ul>
      <div className="cart__subtotal">
        <span>Subtotal</span>
        <span className="cart__subtotal-amount">
          R{cart.subtotal.toFixed(2)}
        </span>
      </div>

      <button
        className="cart__pay-button"
        onClick={() => {
          void checkout();
          alert("Payment successful (demo)");
        }}
      >
        Pay now
      </button>
    </aside>
  );
}
