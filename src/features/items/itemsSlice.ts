
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Item {
  id: number;
  name: string;
  price: number;
}
export interface ItemsState {
  catalog: Item[];
  cart: Record<number, number>; // id -> qty
}

const initialState: ItemsState = {
  catalog: [
    { id: 1, name: 'Apples (1kg)', price: 25.99 },
    { id: 2, name: 'Bread', price: 16.5 },
    { id: 3, name: 'Milk (2L)', price: 29.99 },
    { id: 4, name: 'Eggs (12)', price: 42.0 },
    { id: 5, name: 'Chicken (1kg)', price: 89.99 },
  ],
  cart: {},
};

const itemsSlice = createSlice({
  name: 'items',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      state.cart[id] = (state.cart[id] || 0) + 1;
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      if (!state.cart[id]) return;
      state.cart[id]--;
      if (state.cart[id] <= 0) delete state.cart[id];
    },
    clearCart: (state) => {
      state.cart = {};
    }
  }
});

export const { addToCart, removeFromCart, clearCart } = itemsSlice.actions;
export default itemsSlice.reducer;
