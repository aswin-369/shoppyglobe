import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../redux/cartSlice";

function Checkout() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const [customer, setCustumer] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });

  const [order,setOrder] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setCustumer({
      ...customer,
      [name]: value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    
    if(cartItems.length == 0){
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

  if(order){
    return (
      <div className="checkout-page">
        <h1>Order Placed Successfully!</h1>

        <p>Thank you, {order.customer.fullName}!</p>

        <h2>Order Confirmation</h2>

        <p>Email: {order.customer.email}</p>
        <p>Phone: {order.customer.phone}</p>
        <p>Address: {order.customer.address}</p>

        <h3>Ordered Products</h3>

        {order.items.map((item) => (
          <div key={item.id}>
            <p>{item.title}</p>
            <p>Quantity: {item.quantity}</p>
            <p>
              Subtotal: $
              {(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}

        <h3>Order Total: ${order.total.toFixed(2)}</h3>
      </div>
    );
  }
  
  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <h1>Checkout</h1>
        <p>Your cart is empty. Add products before checking out.</p>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      
      <h2>Order Summary</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="order-summary">
          {cartItems.map((item) => (
            <div key={item.id} className="order-item">
              <img
                src={item.thumbnail}
                alt={item.title}
                width="80"
              />

              <div>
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

          <h3>Grand Total: ${cartTotal.toFixed(2)}</h3>
        </div>
      )}

      <h2>Customer Details</h2>

      <form onSubmit={handleSubmit}>
        <input type="text"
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

               <button type="submit">Continue</button>
      </form>
    </div>
  );
}

export default Checkout;
