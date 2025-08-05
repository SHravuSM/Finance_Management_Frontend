// src/store/authStore.js
import { create } from "zustand";

const useAuthStore = create((set) => ({
  token: null,
  user: null,
  login: async (username, password) => {
    const res = await fetch("http://localhost:8000/login", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ username, password }),
    });

    if (!res.ok) throw new Error("Invalid credentials");

    const data = await res.json();
    set({ token: data.access_token, user: username });
  },
  logout: () => set({ token: null, user: null }),
}));

export default useAuthStore;