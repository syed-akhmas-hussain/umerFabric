import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, CartStateType } from "../../types";

const initialState: CartStateType = {
  items: [],
  total: 0,
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<CartItem>) => {
      const { payload } = action;
      const exist = existCheck(state, payload);
      if (exist) exist.selectedLength += payload.selectedLength;
      else {
        console.log("from add item ", payload);
        state.items.push({ ...payload });
      }
      state.total += payload.selectedLength * payload.item.price;
    },
    increaseQty: (
      state,
      action: PayloadAction<{ id: number; fabric: string }>
    ) => {
      const { payload } = action;
      const exist = existCheck(state, undefined, payload.id, payload.fabric);
      if (exist) {
        exist.selectedLength++;
        state.total += exist.item.price;
      }
    },
    decreaseQty: (
      state,
      action: PayloadAction<{ id: number; fabric: string }>
    ) => {
      const { payload } = action;
      const exist = existCheck(state, undefined, payload.id, payload.fabric);
      if (exist) {
        exist.selectedLength--;
        state.total -= exist.item.price;
      }
    },
    removeItem: (state, action: PayloadAction<number>) => {
      const filteredItems = state.items.filter(
        (eachItem) => eachItem.item.id !== action.payload
      );
      state.items = [...filteredItems];
      state.total = state.items.reduce(
        (acc, eachItem) =>
          (acc += eachItem.selectedLength * eachItem.item.price),
        0
      );
    },
    clearCart: (state) => {
      state.items.length = 0;
      state.total = 0;
    },
  },
});

const existCheck = (
  cart: CartStateType,
  cartItem?: CartItem,
  id?: number,
  fabric?: string
): CartItem | null => {
  if (cartItem) {
    return (
      cart.items.find(
        (eachItem) =>
          eachItem.item.id === cartItem.item.id &&
          eachItem.selectedFabric === cartItem.selectedFabric
      ) ?? null
    );
  } else if (id && fabric) {
    return (
      cart.items.find(
        (eachItem) =>
          eachItem.item.id === id && eachItem.selectedFabric === fabric
      ) ?? null
    );
  } else return null;
};

export const { addItem, removeItem, clearCart, increaseQty, decreaseQty } =
  cartSlice.actions;
export default cartSlice.reducer;
