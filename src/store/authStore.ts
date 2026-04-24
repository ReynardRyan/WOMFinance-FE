import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageKeys } from '../constants/storageKeys';
import { User } from '../types/auth';

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  userEmail: string | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, refreshToken: string, email: string, user?: User) => Promise<void>;
  logout: () => Promise<void>;
  updateTokens: (token: string, refreshToken: string) => Promise<void>;
  restoreSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  refreshToken: null,
  userEmail: null,
  user: null,
  isAuthenticated: false,

  login: async (token: string, refreshToken: string, email: string, user?: User) => {
    await AsyncStorage.multiSet([
      [StorageKeys.AUTH_TOKEN, token],
      [StorageKeys.REFRESH_TOKEN, refreshToken],
      [StorageKeys.USER_EMAIL, email],
    ]);
    set({ token, refreshToken, userEmail: email, user: user ?? null, isAuthenticated: true });
  },

  logout: async () => {
    await AsyncStorage.multiRemove([
      StorageKeys.AUTH_TOKEN,
      StorageKeys.REFRESH_TOKEN,
      StorageKeys.USER_EMAIL,
    ]);
    set({ token: null, refreshToken: null, userEmail: null, user: null, isAuthenticated: false });
  },

  updateTokens: async (token: string, refreshToken: string) => {
    await AsyncStorage.multiSet([
      [StorageKeys.AUTH_TOKEN, token],
      [StorageKeys.REFRESH_TOKEN, refreshToken],
    ]);
    set({ token, refreshToken });
  },

  restoreSession: async () => {
    const results = await AsyncStorage.multiGet([
      StorageKeys.AUTH_TOKEN,
      StorageKeys.REFRESH_TOKEN,
      StorageKeys.USER_EMAIL,
    ]);
    const token = results[0][1];
    const refreshToken = results[1][1];
    const email = results[2][1];

    if (token && refreshToken && email) {
      set({ token, refreshToken, userEmail: email, isAuthenticated: true });
    }
  },
}));
