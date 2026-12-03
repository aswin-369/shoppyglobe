import PropTypes from "prop-types";



function ProductItem({ name, price, image}){
  return (
    <div className=""product-card>
      <img
       src={image}
       alt={name}
       loading="lazy"
       className="product-image"
        />

      <h3>{name}</h3>

      <p className="product-price">${price}</p>

      <button className="add-to-cart">
        Add to Cart
        </button>
    </div>
  );
}

ProductItem.propTypes = {
  name: PropTypes.string.isRequired,
  price:PropTypes.number.isRequired,
  image:PropTypes.number.isRequired,
};

export default ProductItem;