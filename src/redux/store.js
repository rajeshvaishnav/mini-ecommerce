// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice"; // 1. अपने slice को import करें

export const store = configureStore({
  reducer: {
    cart: cartReducer, // 2. रजिस्टर करें: 'cart' नाम से
  },
});
