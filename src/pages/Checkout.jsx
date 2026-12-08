
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../redux/cartSlice";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const [customer, setCustomer] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });

  const [order, setOrder] = useState(null);
  useEffect(() => {
  if (order) {
    const timer = setTimeout(() => {
      navigate("/");
    }, 3000);

    return () => clearTimeout(timer);
  }
    }, [order, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setCustomer({
      ...customer,
      [name]: value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (cartItems.length === 0) {
      return;
    }

    const orderDetails = {
      customer,
      items: cartItems,
      total: cartTotal,
    };

    setOrder(orderDetails);
    dispatch(clearCart());
  };

  if (order) {
    return (
      <div className="checkout-page">
        <div className="order-confirmation">
          <h1>Order Placed Successfully!</h1>

          <p>Thank you, {order.customer.fullName}!</p>

          <h2>Order Confirmation</h2>

          <div className="customer-info">
            <p>Email: {order.customer.email}</p>
            <p>Phone: {order.customer.phone}</p>
            <p>Address: {order.customer.address}</p>
          </div>

          <h3>Ordered Products</h3>

          {order.items.map((item) => (
            <div key={item.id} className="confirmation-item">
              <p>{item.title}</p>
              <p>Quantity: {item.quantity}</p>
              <p>
                Subtotal: $
                {(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}

          <h3 className="confirmation-total">
            Order Total: ${order.total.toFixed(2)}
          </h3>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="empty-checkout">
          <h1>Checkout</h1>
          <p>Your cart is empty. Add products before checking out.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <div className="order-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div key={item.id} className="order-item">
              <img
                src={item.thumbnail}
                alt={item.title}
                loading="lazy"
                className="order-item-image"
              />

              <div className="order-item-details">
                <h3>{item.title}</h3>
                <p>Price: ${item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <p>
                  Subtotal: $
                  {(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}

          <h3 className="grand-total">
            Grand Total: ${cartTotal.toFixed(2)}
          </h3>
        </div>

        <div className="customer-details">
          <h2>Customer Details</h2>

          <form onSubmit={handleSubmit} className="checkout-form">
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={customer.fullName}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={customer.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={customer.phone}
              onChange={handleChange}
              required
            />

            <textarea
              name="address"
              placeholder="Delivery Address"
              value={customer.address}
              onChange={handleChange}
              required
            />

            <button type="submit">Place Order</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
