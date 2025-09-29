import axios from "axios";
import { store } from "../store"; // Import du store
import { RootState } from "../store"; // Import du type RootState
import { router } from "expo-router";
import { showNotification } from "../store/slices/notificationSlice";

// Récupération des variables d'environnement
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;
const API_TIMEOUT = parseInt(process.env.EXPO_PUBLIC_API_TIMEOUT || "10000");

// Validation des variables obligatoires
if (!API_BASE_URL) {
  throw new Error("EXPO_PUBLIC_API_URL n'est pas définie");
}
const API = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
});

console.log("API Config:", {
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  env: process.env.EXPO_PUBLIC_APP_ENV,
});

// // Création de l'instance Axios avec la configuration de base
// const API = axios.create({
//   baseURL: process.env.EXPO_PUBLIC_API_URL,
//   timeout: 10000, // Timeout de 10 secondes
// });

// INTERCEPTEUR : se déclenche avant chaque requête
API.interceptors.request.use(
  (config) => {
    // On récupère le state actuel du store
    const state: RootState = store.getState();

    // On récupère le token d'authentification
    const token = state.auth.token;

    // Si un token existe, on l'ajoute aux headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// INTERCEPTEUR : se déclenche après chaque réponse
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      store.dispatch({ type: "auth/logout" });

      // router.navigate("/login");
    }

    if (error.response?.status === 500) {
      store.dispatch(
        showNotification({
          message: "Erreur serveur, réessayez plus tard",
          type: "error",
          duration: 5000,
        })
      );
    }
    return Promise.reject(error);
  }
);

export default API;
