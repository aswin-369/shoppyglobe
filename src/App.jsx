import {
   createBrowserRouter, 
   RouterProvider, 
   Outlet 
  } from "react-router-dom";
import { lazy, Suspense } from "react";

const Header = lazy(() => import("./components/Header"));
import "./App.css";
const ProductList = lazy(() => import("./components/ProductList"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
const NotFound = lazy(() => import("./pages/NotFound"));

function Home() {
  return <ProductList/>

}

function Layout(){
  return (
    <>
      <Header/>

      <Suspense fallback={ <p>Loading page...</p>}>
      <Outlet/>
      </Suspense>
    </>
  );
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