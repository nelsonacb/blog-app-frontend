import { create } from "zustand";
import {
  authService,
  type User,
  type LoginData,
  type RegisterData,
} from "../services/auth";

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;

  // Actions
  login: (credentials: LoginData) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  getProfile: () => Promise<void>;
  updateProfile: (userData: Partial<User>) => Promise<void>;
  clearError: () => void;
  initializeAuth: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: localStorage.getItem("token"),
  isLoading: false,
  isAuthenticated: !!localStorage.getItem("token"),
  error: null,

  login: async (credentials: LoginData) => {
    set({ isLoading: true, error: null });
    try {
      const authData = await authService.login(credentials);

      localStorage.setItem("token", authData.token);
      set({
        user: authData.user,
        token: authData.token,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || "Error en el login",
        isLoading: false,
      });
      throw error;
    }
  },

  register: async (userData: RegisterData) => {
    set({ isLoading: true, error: null });
    try {
      const authData = await authService.register(userData);

      localStorage.setItem("token", authData.token);
      set({
        user: authData.user,
        token: authData.token,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || "Error en el registro",
        isLoading: false,
      });
      throw error;
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await authService.logout();
    } catch (error) {
      console.error("Error durante logout:", error);
    } finally {
      localStorage.removeItem("token");
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },

  getProfile: async () => {
    set({ isLoading: true });
    try {
      const user = await authService.getProfile();
      set({ user, isLoading: false });
    } catch (error: any) {
      localStorage.removeItem("token");
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: error.response?.data?.message || "Error obteniendo perfil",
      });
      throw error;
    }
  },

  updateProfile: async (userData: Partial<User>) => {
    set({ isLoading: true, error: null });
    try {
      const user = await authService.updateProfile(userData);
      set({ user, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || "Error actualizando perfil",
        isLoading: false,
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),

  initializeAuth: () => {
    const token = localStorage.getItem("token");
    if (token && !get().user) {
      get()
        .getProfile()
        .catch(() => {
          localStorage.removeItem("token");
        });
    }
  },
}));

export const useAuth = () => {
  const {
    user,
    token,
    isLoading,
    isAuthenticated,
    error,
    login,
    register,
    logout,
    getProfile,
    updateProfile,
    clearError,
    initializeAuth,
  } = useAuthStore();

  return {
    user,
    token,
    isLoading,
    isAuthenticated,
    error,
    login,
    register,
    logout,
    getProfile,
    updateProfile,
    clearError,
    initializeAuth,
  };
};
