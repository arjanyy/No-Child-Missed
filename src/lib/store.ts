"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthUser } from "./api/auth";
import { Role } from "./types";

type SessionState = {
  role: Role | null;
  accessToken: string | null;
  user: AuthUser | null;
  simpleMode: boolean;
  setRole: (role: Role | null) => void;
  setAuth: (payload: {
    accessToken: string;
    user: AuthUser;
  }) => void;
  signOut: () => void;
  setSimpleMode: (b: boolean) => void;
};

export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      role: null,
      accessToken: null,
      user: null,
      simpleMode: false,
      setRole: (role) => set({ role }),
      setAuth: ({ accessToken, user }) =>
        set({
          accessToken,
          user,
          role: user.role,
        }),
      signOut: () =>
        set({
          role: null,
          accessToken: null,
          user: null,
        }),
      setSimpleMode: (simpleMode) => set({ simpleMode }),
    }),
    { name: "ncm-session" },
  ),
);

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("ncm-session");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { state?: { accessToken?: string } };
    return parsed.state?.accessToken ?? null;
  } catch {
    return null;
  }
}
