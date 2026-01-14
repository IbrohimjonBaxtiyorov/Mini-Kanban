import { configureStore } from "@reduxjs/toolkit";
import kanbanReducer from "./todoSlice/kanbanSlice.js";
export const store = configureStore({
  reducer: {
    state: kanbanReducer,
  },
});
