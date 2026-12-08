import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

function Cart() {
  const cartItems = useSelector((state) => state.cart.items);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your Cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
      )}

      <div className="cart-total">
        <h2>Total: ${cartTotal.toFixed(2)}</h2>

        {cartItems.length > 0 && (
          <Link to="/checkout" className="checkout-button">
            Proceed to Checkout
          </Link>
        )}
      </div>
    </div>
  );
}

export default Cart;