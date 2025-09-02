import { create } from 'zustand';
import { apiService } from './api';
import { removeAuthToken } from './api';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  profileImage?: string;
  phone?: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  // Actions
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (userData: { name: string; email: string; password: string; role: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  checkAuth: () => Promise<void>;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  isAuthenticated: false,

  setUser: (user) => {
    set({ user, isAuthenticated: !!user });
  },

  setLoading: (loading) => set({ loading }),

  checkAuth: async () => {
    console.log('AuthStore: checkAuth called');
    try {
      const res = await apiService.getProfile();
      console.log('AuthStore: getProfile response:', res);
      const user = (res.data && (res.data as { user?: User }).user) ? (res.data as { user: User }).user : null;
      if (user) {
        console.log('AuthStore: setting user:', user);
        set({ user, isAuthenticated: true, loading: false });
      } else {
        console.log('AuthStore: no user data, setting null');
        set({ user: null, isAuthenticated: false, loading: false });
      }
    } catch {
      set({ user: null, isAuthenticated: false, loading: false });
    }
  },

  login: async (email: string, password: string) => {
    try {
      const res = await apiService.loginAdmin({ email, password });
      if (res.data) {
        const accessToken = (res.data as { accessToken?: string }).accessToken;
        // Store JWT in localStorage for API requests
        if (typeof window !== 'undefined' && accessToken) {
          localStorage.setItem('auth_token', accessToken);
        }
        // After login, check auth to hydrate user state
        await useAuthStore.getState().checkAuth();
        return { success: true };
      } else {
        return { success: false, error: res.error || 'Login failed' };
      }
    } catch {
      return { success: false, error: 'An unexpected error occurred' };
    }
  },

  register: async (userData) => {
    try {
      const res = await apiService.register(userData);
      if (res.data) {
        // After register, check auth to hydrate user state
        await useAuthStore.getState().checkAuth();
        return { success: true };
      } else {
        return { success: false, error: res.error || 'Registration failed' };
      }
    } catch {
      return { success: false, error: 'An unexpected error occurred' };
    }
  },

  logout: async () => {
    try {
      await apiService.logout();
    } catch {
      // Ignore logout error
    }
    set({ user: null, isAuthenticated: false });
    removeAuthToken();
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  },
})); 