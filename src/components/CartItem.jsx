import { useDispatch } from "react-redux";
import PropTypes from "prop-types";

import {
  removeFromCart,
  updateQuantity
} from "../redux/cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img
        src={item.thumbnail}
        alt={item.title}
        loading="lazy"
        className="cart-image"

      />

      <div className="cart-item-details">
        <h3>{item.title}</h3>
        <p>Price: ${item.price}</p>

        <div className="quantity-controls">
          <button
            onClick={() =>
              dispatch(
                updateQuantity({
                  id: item.id,
                  quantity: item.quantity - 1
                })
              )
            }
            disabled={item.quantity === 1}
          >
            -
          </button>

          <span>{item.quantity}</span>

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
        </div>

        <button
          className="remove-button"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Remove
        </button>
      </div>

      <p className="item-subtotal">
        ${(item.price * item.quantity).toFixed(2)}
      </p>
    </div>
  );
}
CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    thumbnail: PropTypes.string.isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
};

export default CartItem;

