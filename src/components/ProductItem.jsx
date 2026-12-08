import { Link } from "react-router-dom";
import PropTypes from "prop-types";


function ProductItem({ id,name, price, image}){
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

      <button className="add-to-cart">
        Add to Cart
        </button>
    </div>
  );
}

ProductItem.propTypes = {
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  price:PropTypes.number.isRequired,
  image:PropTypes.number.isRequired,
};

export default ProductItem;