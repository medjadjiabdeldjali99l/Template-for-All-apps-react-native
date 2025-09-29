import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Type pour les notifications
interface Notification {
  message: string;
  type: "error" | "success" | "warning" | "info";
  duration?: number; // Durée d'affichage en ms
}

interface NotificationState {
  notification: Notification | null;
}

// État initial
const initialState: NotificationState = {
  notification: null,
};

// Création du slice
const notificationSlice = createSlice({
  name: "notification", // Nom différent du auth
  initialState,
  reducers: {
    showNotification: (state, action: PayloadAction<Notification>) => {
      state.notification = action.payload;
    },

    clearNotification: (state) => {
      state.notification = null;
    },
  },
});

export const { showNotification, clearNotification } =
  notificationSlice.actions;
export default notificationSlice.reducer;
