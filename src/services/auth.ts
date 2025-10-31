import { api } from "./config";

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
  roles: Array<{
    name: string;
    pivot: {
      model_id: number;
      role_id: number;
      model_type: string;
    };
  }>;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

export interface AuthData {
  user: User;
  token: string;
  token_type: string;
}

export interface AuthResponse extends ApiResponse<AuthData> {}

export const authService = {
  login: async (credentials: LoginData): Promise<AuthData> => {
    const response = await api.post<AuthResponse>("/login", credentials);
    return response.data.data;
  },

  register: async (userData: RegisterData): Promise<AuthData> => {
    const response = await api.post<AuthResponse>("/register", userData);
    return response.data.data;
  },

  logout: async (): Promise<void> => {
    await api.post("/logout");
  },

  getProfile: async (): Promise<User> => {
    const response = await api.get<ApiResponse<User>>("/user");
    return response.data.data;
  },

  updateProfile: async (userData: Partial<User>): Promise<User> => {
    const response = await api.put<ApiResponse<User>>(
      "/user/profile",
      userData
    );
    return response.data.data;
  },
};
