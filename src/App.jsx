import {
   createBrowserRouter, 
   RouterProvider, 
   Outlet 
  } from "react-router-dom";

import Header from "./components/Header";
import "./App.css";
import ProductList from "./components/ProductList";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";

function Home() {
  return <ProductList/>

}

function Layout(){
  return (
    <>
      <Header/>
      <Outlet/>
    </>
  )
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    errorElement: <NotFound/>,
    children: [
      {
        index: true,
        element: <Home/>
      },
      {
        path: "products/:id",
        element: <ProductDetail/>
      },
      {
        path: "cart",
        element: <Cart/>
      },
      {
        path: "checkout",
        element: <Checkout/>
      },
      {
        path: "*",
        element: <NotFound/>
      }
    ]
  }
]);

function App(){
  return <RouterProvider router={router}/>
}

export default App;