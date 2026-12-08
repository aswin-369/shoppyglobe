import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";

function ProductDetail(){
  const { id } = useParams();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try{
        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok){
          throw new Error("Product not Found");
        }

        const data = await response.json();

        setProduct(data);
      }catch(err){
        setError(err.message);
      }finally{
        setLoading(false);
      }
    };


    fetchProduct();
  },[id]);

  if(loading){
    return <p>Loading product details...</p>;
  }

  if(error){
    return <p>Error: {error}</p>
  }

  return(
    <div className="product-detail">
      <img 
       src={product.thumbnail}
        alt={product.title} 
        loading="lazy"
        />

        <div>
          <h2>{product.title}</h2>

          <p>{product.description}</p>

          <h3>Price: ${product.price}</h3>

          <p>Rating: {product.rating}</p>

          <p>Category: {product.category}</p>

          <p>Brand: {product.brand}</p>

          <button onClick={() => dispatch(addToCart(product))}>
            Add to Cart
          </button>

          <p>Items in cart: {cartItems.reduce(
            (total, item) => total + item.quantity,
              0
              )}</p>
        </div>
    </div>
  );
}

export default ProductDetail;