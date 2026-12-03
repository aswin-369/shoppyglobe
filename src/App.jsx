import Header from "./components/Header";
import ProductItem from "./components/ProductItem";

function App(){
  const products = [
    {
      id:1,
      name:"iPhone 15",
      price:50000
    },
    {
      id:2,
      name:"Samsung Galaxy S25",
      price:60000
    },
    {
      id:3,
      name:"Vivo X200",
      price:75000
    },
  ]

  return (
    <>
    <Header/>
    <h2>Our Products</h2>

    {products.map((product) =>(
     <ProductItem
      key={product.id}
      name={product.name}
      price={product.price}
     />
    ))}
    </>
  );
}

export default App;