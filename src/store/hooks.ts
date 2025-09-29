import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./index";
import { store } from "./index"; // ← IMPORT MANQUANT !

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Helper pour utiliser le store outside React components
export const getStoreState = (): RootState => {
  return store.getState(); // ← Plus besoin de "as RootState" car store est déjà typé
};
