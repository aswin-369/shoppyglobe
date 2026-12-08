
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

function ProductItem({ id, name, price, image }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id,
        title: name,
        price,
        thumbnail: image,
      })
    );
  };

  return (
    <div className="product-card">
      <Link to={`/products/${id}`} className="product-link">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="product-image"
        />

        <h3>{name}</h3>
      </Link>

      <p className="product-price">${price}</p>

      <button
        className="add-to-cart"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
}

ProductItem.propTypes = {
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  image: PropTypes.string.isRequired,
};

export default ProductItem;
