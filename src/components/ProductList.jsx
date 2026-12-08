import useFetchProducts from "../hooks/useFetchProducts";
import ProductItem from "./ProductItem";

function ProductList(){
  const { products, loading, error } = useFetchProducts();

  if(loading){
    return <p>Loading products...</p>
  }

  if(error){
    return <p>Error: {error}</p>
  }

  return (
    <section>
      <h2>Our Products</h2>

      <div className="product-list">
        {products.map((product) => (
          <ProductItem
          key={product.id}
          id={product.id}
          name={product.title}
          price={product.price}
          image={product.thumbnail}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductList;