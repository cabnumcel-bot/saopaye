"use client";

import { mutate } from "swr";
import { pi } from "@/lib/pi";
import { makeSaoCode } from "@/components/market-section";

export const PAYMENTS_KEY = "payments";
const MAX_ENTRIES = 100;

export type PaymentStatus = "paid" | "pending" | "refunded";

export type PaymentKind =
  | "shop"
  | "express"
  | "topup"
  | "fuel"
  | "gas"
  | "transport"
  | "utilities"
  | "health";

export type PaymentEntry = {
  id: string;
  name: { fr: string; en: string; ar: string };
  price: number;
  date: string;
  status: PaymentStatus;
  code: string;
  kind?: PaymentKind;
  fcfa?: number;
  seller?: string;
  country?: string;
  city?: string;
  district?: string;
};

const RETRY_DELAYS_MS = [2500, 5500, 5500];

// The backend rate-limits writes per key, so a rejected call is retried after a pause.
async function withRetry<T>(run: () => Promise<T>): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
    try {
      return await run();
    } catch (error) {
      lastError = error;
      if (attempt < RETRY_DELAYS_MS.length) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
      }
    }
  }
  throw lastError;
}

const LOCAL_OPERATIONS_KEY = "saopaye-operations";

function readLocalOperations(): PaymentEntry[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_OPERATIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as PaymentEntry[]) : [];
  } catch {
    return [];
  }
}

function writeLocalOperations(items: PaymentEntry[]) {
  window.localStorage.setItem(LOCAL_OPERATIONS_KEY, JSON.stringify(items));
}

async function loadRemotePayments(): Promise<PaymentEntry[]> {
  const record = await withRetry(() => pi.userState.get(PAYMENTS_KEY));
  const items = record?.blob?.items;
  return Array.isArray(items) ? (items as PaymentEntry[]) : [];
}

// Journal shown on the Payments page: local Services operations plus Pi purchases, newest first.
export async function loadPayments(): Promise<PaymentEntry[]> {
  const local = readLocalOperations();
  let remote: PaymentEntry[] = [];
  try {
    const record = await pi.userState.get(PAYMENTS_KEY);
    const items = record?.blob?.items;
    remote = Array.isArray(items) ? (items as PaymentEntry[]) : [];
  } catch {
    remote = [];
  }
  return [...local, ...remote].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

async function save(items: PaymentEntry[]) {
  const trimmed = items.slice(0, MAX_ENTRIES);
  await withRetry(() => pi.userState.set(PAYMENTS_KEY, { items: trimmed }));
  await mutate(PAYMENTS_KEY);
}

export async function recordPendingPayment(
  name: PaymentEntry["name"],
  price: number,
): Promise<string | null> {
  try {
    const entry: PaymentEntry = {
      id: crypto.randomUUID(),
      name,
      price,
      date: new Date().toISOString(),
      status: "pending",
      code: makeSaoCode(),
    };
    await save([entry, ...(await loadRemotePayments())]);
    return entry.id;
  } catch {
    return null;
  }
}

export type PendingOperationInput = {
  kind: PaymentKind;
  name: PaymentEntry["name"];
  fcfa: number;
  seller: string;
  country: string;
  city: string;
  district?: string;
};

export async function recordPendingOperation(input: PendingOperationInput): Promise<PaymentEntry> {
  const entry: PaymentEntry = {
    id: crypto.randomUUID(),
    name: input.name,
    price: 0,
    date: new Date().toISOString(),
    status: "pending",
    code: makeSaoCode(),
    kind: input.kind,
    fcfa: input.fcfa,
    seller: input.seller,
    country: input.country,
    city: input.city,
    district: input.district || undefined,
  };
  writeLocalOperations([entry, ...readLocalOperations()].slice(0, MAX_ENTRIES));
  await mutate(PAYMENTS_KEY);
  return entry;
}

export async function markPaymentPaid(id: string | null) {
  if (!id) return;
  try {
    const items = await loadRemotePayments();
    await save(items.map((e) => (e.id === id ? { ...e, status: "paid" as const } : e)));
  } catch {}
}

export async function discardPayment(id: string | null) {
  if (!id) return;
  try {
    const items = await loadRemotePayments();
    await save(items.filter((e) => e.id !== id));
  } catch {}
}
