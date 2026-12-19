import type { Store } from "../application/register.ts";
const key = "attendance:v1";
export const browser: Store = {
  read: () => JSON.parse(window.localStorage.getItem(key) ?? "[]"),
  write: (list) => window.localStorage.setItem(key, JSON.stringify(list)),
};
