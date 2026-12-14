"use client";

import { useSyncExternalStore } from "react";
import type { Role } from "./auth";

/*
 * Everything the prototype "remembers" between pages lives here, in localStorage:
 * redeemed vouchers, quota alerts the admin sent, password reset requests, which
 * notifications were read, and the settings page. There is no backend in this build.
 */

export type Period = "Weekly" | "Monthly" | "Annual";

export type Voucher = { id: string; amount: number; code: string; at: number };
export type QuotaAlert = { id: string; from: string; at: number };
export type ResetRequest = { id: string; username: string; name: string; at: number };

export type Settings = {
  defaultPeriod: Period;
  quotaAlerts: boolean;
  learningReminders: boolean;
  resetRequests: boolean;
};

export type ProtoState = {
  vouchers: Voucher[];
  quotaAlerts: QuotaAlert[];
  resetRequests: ResetRequest[];
  read: string[];
  settings: Record<Role, Settings>;
};

const DEFAULT_SETTINGS: Settings = {
  defaultPeriod: "Weekly",
  quotaAlerts: true,
  learningReminders: true,
  resetRequests: true,
};

const EMPTY: ProtoState = {
  vouchers: [],
  quotaAlerts: [],
  resetRequests: [],
  read: [],
  settings: { operator: DEFAULT_SETTINGS, admin: DEFAULT_SETTINGS },
};

const KEY = "ut-ace-prototype";
const listeners = new Set<() => void>();
let cache: { raw: string | null; state: ProtoState } | null = null;

function parse(raw: string | null): ProtoState {
  if (!raw) return EMPTY;
  try {
    const value = JSON.parse(raw) as Partial<ProtoState>;
    return {
      vouchers: Array.isArray(value.vouchers) ? value.vouchers : [],
      quotaAlerts: Array.isArray(value.quotaAlerts) ? value.quotaAlerts : [],
      resetRequests: Array.isArray(value.resetRequests) ? value.resetRequests : [],
      read: Array.isArray(value.read) ? value.read : [],
      settings: {
        operator: { ...DEFAULT_SETTINGS, ...value.settings?.operator },
        admin: { ...DEFAULT_SETTINGS, ...value.settings?.admin },
      },
    };
  } catch {
    return EMPTY;
  }
}

function read(): ProtoState {
  const raw = window.localStorage.getItem(KEY);
  if (!cache || cache.raw !== raw) cache = { raw, state: parse(raw) };
  return cache.state;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function update(change: (state: ProtoState) => ProtoState) {
  window.localStorage.setItem(KEY, JSON.stringify(change(read())));
  notify();
}

export function useProto(): ProtoState {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function voucherCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const pick = () => alphabet[Math.floor(Math.random() * alphabet.length)];
  const block = () => Array.from({ length: 4 }, pick).join("");
  return `ACE-${block()}-${block()}`;
}

export function redeemCredit(amount: number): Voucher {
  const voucher: Voucher = { id: newId("voucher"), amount, code: voucherCode(), at: Date.now() };
  update((s) => ({ ...s, vouchers: [voucher, ...s.vouchers] }));
  return voucher;
}

export function sendQuotaAlert(from: string) {
  update((s) => ({ ...s, quotaAlerts: [{ id: newId("alert"), from, at: Date.now() }, ...s.quotaAlerts] }));
}

export function requestPasswordReset(username: string, name: string) {
  update((s) => ({
    ...s,
    resetRequests: [{ id: newId("reset"), username, name, at: Date.now() }, ...s.resetRequests],
  }));
}

export function markRead(ids: string[]) {
  update((s) => ({ ...s, read: Array.from(new Set([...s.read, ...ids])) }));
}

export function updateSettings(role: Role, patch: Partial<Settings>) {
  update((s) => ({ ...s, settings: { ...s.settings, [role]: { ...s.settings[role], ...patch } } }));
}

export function resetPrototype() {
  window.localStorage.removeItem(KEY);
  notify();
}
