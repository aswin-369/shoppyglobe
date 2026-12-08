import { useSelector } from "react-redux";
import useFetchProducts from "../hooks/useFetchProducts";
import ProductItem from "./ProductItem";

function ProductList() {
  const { products, loading, error } = useFetchProducts();

  const searchTerm = useSelector(
    (state) => state.search.searchTerm
  );

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  // Filter products based on search text
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section>
      <h2>Our Products</h2>

      {filteredProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-list">
          {filteredProducts.map((product) => (
            <ProductItem
              key={product.id}
              id={product.id}
              name={product.title}
              price={product.price}
              image={product.thumbnail}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductList;