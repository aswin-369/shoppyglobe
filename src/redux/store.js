import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import searchReducer from "./searchSlice";

// Load cart from localStorage
const loadCartFromLocalStorage = () => {
  try {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);

      if (Array.isArray(parsedCart.items)) {
        return parsedCart;
      }
    }
  } catch (error) {
    console.log("Error loading cart:", error);
  }

  return { items: [] };
};

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    search: searchReducer,
  },

  preloadedState: {
    cart: loadCartFromLocalStorage(),
  },
});

// Save cart to localStorage
store.subscribe(() => {
  try {
    const cartState = store.getState().cart;

    localStorage.setItem("cart", JSON.stringify(cartState));
  } catch (error) {
    console.log("Error saving cart:", error);
  }
});