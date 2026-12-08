import { useSelector, useDispatch } from "react-redux";

import{
  removeFromCart,
  updateQuantity
} from "../redux/cartSlice";

function Cart(){
  const cartItems = useSelector((state) => state.cart.items);

  const dispatch = useDispatch();

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your Cart is empty.</p> 
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key ={item.id}>
              <img
               src={item.thumbnail} 
               alt={item.title} 
               width="100"
               />

               <h3>{item.title}</h3>
               <p>Price: {item.price}</p>
               <p>Quantity: {item.quantity}</p>

               <button 
               onClick={() =>
                dispatch(
                  updateQuantity({
                    id: item.id,
                    quantity: item.quantity - 1
                  })
                )
               }
               disabled = {item.quantity === 1}>
                -
               </button>

               <button
               onClick={() =>
                dispatch(
                  updateQuantity({
                    id: item.id,
                    quantity: item.quantity + 1
                  })
                )
               }
               >
                +
               </button>

               <button 
               onClick={() => 
                dispatch(removeFromCart(item.id))
               }>
                Remove
               </button>
            </div>
          ))}
        </div>
      )}
      <h2>
        Total: ${cartTotal.toFixed(2)}
       </h2>
    </div>
  );
}

export default Cart;