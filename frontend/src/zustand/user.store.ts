import type { AuthResponse } from "@/requests/auth.request";
import { create } from "zustand";

interface UserStore {
  user: AuthResponse | null;
  setUser: (user: AuthResponse) => void;
  renoveUser: () => void;
}
function getStoredUser(): AuthResponse | null {
  try {
    const saved = localStorage.getItem("auth");
    if (!saved) {
      return null;
    }
    return JSON.parse(saved);
  } catch (error) {
    return null;
  }
}
export const useUserStore = create<UserStore>((set) => ({
  user: getStoredUser(),
  setUser: (user: AuthResponse) => set({ user }),
  renoveUser: () => set({ user: null }),
}));
