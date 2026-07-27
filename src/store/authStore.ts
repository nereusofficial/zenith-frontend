import { create } from 'zustand';
import * as Keychain from 'react-native-keychain';

interface AuthUser {
  id: string;
  email: string;
  username: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  setAuth: (token: string, user: AuthUser) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,

  setAuth: async (token, user) => {
    await Keychain.setGenericPassword('zenith_token', token);
    set({ user, isAuthenticated: true });
  },

  logout: async () => {
    await Keychain.resetGenericPassword();
    set({ user: null, isAuthenticated: false });
  },

  restoreSession: async () => {
    const credentials = await Keychain.getGenericPassword();
    if (credentials) {
      set({ isAuthenticated: true });
      // Note: we only have the token here, not the user object —
      // fine for now, we'll fetch /stats/me on app load to hydrate user data
    }
  },
}));