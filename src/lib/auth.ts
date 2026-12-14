"use client";

import { useMemo, useSyncExternalStore } from "react";

export type Role = "operator" | "admin";

export type Session = {
  username: string;
  role: Role;
  name: string;
  avatar: string;
};

type Account = Session & { password: string };

// Front-end only: there is no backend in this build, so the two demo accounts live here.
export const demoAccounts: readonly Account[] = [
  {
    username: "operator",
    password: "operator123",
    role: "operator",
    name: "Wisnu Aryo",
    avatar: "/images/avatar-wisnu.webp",
  },
  {
    username: "admin",
    password: "admin123",
    role: "admin",
    name: "Ghina Aprisya",
    avatar: "/images/avatar-ghina.webp",
  },
];

const STORAGE_KEY = "ut-ace-session";
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function readRaw(): string | null {
  return window.localStorage.getItem(STORAGE_KEY) ?? window.sessionStorage.getItem(STORAGE_KEY);
}

function parse(raw: string | null): Session | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<Session>;
    const account = demoAccounts.find((a) => a.username === value.username && a.role === value.role);
    if (!account) return null;
    return { username: account.username, role: account.role, name: account.name, avatar: account.avatar };
  } catch {
    return null;
  }
}

export function homeFor(role: Role) {
  return role === "admin" ? "/admin/operator" : "/operator";
}

export function signIn(username: string, password: string, remember: boolean): Session | null {
  const account = demoAccounts.find(
    (a) => a.username === username.trim().toLowerCase() && a.password === password,
  );
  if (!account) return null;
  const raw = JSON.stringify({ username: account.username, role: account.role });
  window.localStorage.removeItem(STORAGE_KEY);
  window.sessionStorage.removeItem(STORAGE_KEY);
  (remember ? window.localStorage : window.sessionStorage).setItem(STORAGE_KEY, raw);
  notify();
  return parse(raw);
}

export function signOut() {
  window.localStorage.removeItem(STORAGE_KEY);
  window.sessionStorage.removeItem(STORAGE_KEY);
  notify();
}

/** The demo account with this username, without its password. */
export function findAccount(username: string): Session | null {
  const account = demoAccounts.find((a) => a.username === username.trim().toLowerCase());
  return account ? { username: account.username, role: account.role, name: account.name, avatar: account.avatar } : null;
}

function readRemembered() {
  return window.localStorage.getItem(STORAGE_KEY) !== null;
}

/** `true` when the session survives closing the tab ("Remember Me"). */
export function useRemembered(): boolean {
  return useSyncExternalStore(subscribe, readRemembered, () => false);
}

/** Moves the current session between localStorage (kept) and sessionStorage (ends with the tab). */
export function setRemembered(remember: boolean) {
  const raw = readRaw();
  if (!raw) return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.sessionStorage.removeItem(STORAGE_KEY);
  (remember ? window.localStorage : window.sessionStorage).setItem(STORAGE_KEY, raw);
  notify();
}

/** `undefined` until the browser storage has been read, then the session or `null`. */
export function useSession(): Session | null | undefined {
  const raw = useSyncExternalStore<string | null | undefined>(subscribe, readRaw, () => undefined);
  return useMemo(() => (raw === undefined ? undefined : parse(raw)), [raw]);
}
