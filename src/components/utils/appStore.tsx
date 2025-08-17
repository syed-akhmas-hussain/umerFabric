import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const loadState = () => {
  try {
    const savedState = localStorage.getItem("cart");
    if (savedState) {
      const parsed = JSON.parse(savedState);
      return {
        cart: {
          items: parsed.items ?? [],
          total: parsed.total ?? 0,
        },
      };
    } else return undefined;
  } catch (e) {
    console.warn(`${(e as Error).message}`);
    return undefined;
  }
};
const saveState = (state: RootState) => {
  try {
    localStorage.setItem("cart", JSON.stringify(state.cart));
  } catch (e) {
    console.warn("Failed to save state");
  }
};

const appStore = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: loadState(),
});

export type RootState = ReturnType<typeof appStore.getState>;

appStore.subscribe(() => {
  saveState(appStore.getState());
});

export default appStore;
