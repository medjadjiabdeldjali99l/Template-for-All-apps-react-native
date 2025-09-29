import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Type pour l'utilisateur
interface User {
  id: string;
  email: string;
  name: string;
}

// Type pour l'état d'authentification
interface AuthState {
  user: User | null;
  token: string | null;
  userType: "admin" | "driver" | null;
  isLoading: boolean;
  error: string | null;
}

// État initial
const initialState: AuthState = {
  user: null,
  token: null,
  userType: null,
  isLoading: false,
  error: null,
};

// Création du slice avec createSlice
const authSlice = createSlice({
  name: "auth", // Nom du slice
  initialState, // État initial
  reducers: {
    // Action : démarrage de la connexion
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },

    // Action : connexion réussie
    loginSuccess: (
      state,
      action: PayloadAction<{
        user: User;
        token: string;
        userType: "admin" | "driver";
      }>
    ) => {
      state.isLoading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.userType = action.payload.userType;
      state.error = null;
    },

    // Action : échec de la connexion
    loginFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
      state.user = null;
      state.token = null;
      state.userType = null;
    },

    // Action : déconnexion
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.userType = null;
      state.error = null;
    },
  },
});

// Export des actions pour les utiliser dans les composants
export const { loginStart, loginSuccess, loginFailure, logout } =
  authSlice.actions;

// Export du reducer pour le connecter au store
export default authSlice.reducer;
