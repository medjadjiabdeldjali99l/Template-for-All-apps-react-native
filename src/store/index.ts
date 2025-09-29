import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import notificationReducer from "./slices/notificationSlice"; // ✅ NOUVEAU

export const store = configureStore({
  reducer: {
    auth: authReducer,
    notification: notificationReducer, // ✅ INTÈGRE le nouveau slice
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
