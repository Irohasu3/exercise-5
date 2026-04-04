import { create } from "zustand";

type User = {
  username: string;
  password: string;
  firstName?: string;
  lastName?: string;
  photo?: string;
};

type AuthState = {
  user: User | null;

  register: (username: string, password: string) => void;
  login: (username: string, password: string) => boolean;
  logout: () => void;

  completeSetup: (data: {
    firstName: string;
    lastName: string;
    photo: string;
  }) => void;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,

  register: (username, password) =>
    set({ user: { username, password } }),

  login: (username, password) => {
    const user = get().user;
    if (!user) return false;

    return user.username === username && user.password === password;
  },

  logout: () => set({ user: null }),

  completeSetup: (data) => {
    const current = get().user;
    if (!current) return;

    set({
      user: {
        ...current,
        firstName: data.firstName,
        lastName: data.lastName,
        photo: data.photo,
      },
    });
  },
}));