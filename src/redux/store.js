import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice"
import { array } from "prop-types";

//Load
const loadCartFromLocalStorage = () => {
  try{
    const savedCart = localStorage.getItem("cart");

    if(savedCart){
      const parsedCart = JSON.parse(savedCart);

      if(Array.isArray(parsedCart.items)){
        return parsedCart;
      }
    }
  } catch(error){
    console.log("Error loading cart:",error);
    
  }

  return { items:[]}
};

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },

  preloadedState:{
    cart: loadCartFromLocalStorage(),

  },
});

//Save cart
store.subscribe(() => {
  const cartState = store.getState().cart;

  localStorage.setItem("cart",JSON.stringify(cartState));
});