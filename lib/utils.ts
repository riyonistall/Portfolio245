import clsx, { type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function formatYearRange(start: string, end?: string): string {
  const s = start.slice(0, 4);
  const e = end ? end.slice(0, 4) : "Present";
  return s === e ? s : `${s} — ${e}`;
}
