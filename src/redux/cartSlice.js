import { createSlice } from "@reduxjs/toolkit";

const loadCardFromStorage = () => {
  const savedCart = localStorage.getItem("my-redux-cart");
  return savedCart ? JSON.parse(savedCart) : [];
};

const cartSlice = createSlice({
  name: "cart",
  initialState: loadCardFromStorage(),

  reducers: {
    //ACTION 1 -  Add To Cart
    addToCart: (state, action) => {
      const product = action.payload;

      const existingItem = state.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({ ...product, quantity: 1 });
      }
      localStorage.setItem("my-redux-cart", JSON.stringify(state));
    },

    // ✅ Action 2: Remove from Cart
    removeFromCart: (state, action) => {
      const id = action.payload;
      // हमें state को filter करके return करना होगा
      const newState = state.filter((item) => item.id !== id);

      localStorage.setItem("my-redux-cart", JSON.stringify(newState));
      return newState;
    },

    // ✅ Action 3: Decrease Quantity (Optional Challenge)
    decreaseQty: (state, action) => {
      const id = action.payload;
      const existingItem = state.find((item) => item.id === id);

      if (existingItem.quantity === 1) {
        // अगर 1 है तो हटा दो
        const newState = state.filter((item) => item.id !== id);
        localStorage.setItem("my-redux-cart", JSON.stringify(newState));
        return newState;
      } else {
        // नहीं तो -1 कर दो
        existingItem.quantity -= 1;
        localStorage.setItem("my-redux-cart", JSON.stringify(state));
      }
    },
  },
});

export const { addToCart, removeFromCart, decreaseQty } = cartSlice.actions;
export default cartSlice.reducer;
