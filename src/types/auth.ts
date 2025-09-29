// Types pour l'authentification
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
}

export type UserType = "admin" | "driver";

export interface AuthState {
  user: User | null;
  token: string | null;
  userType: UserType | null;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
  userType: UserType;
}
