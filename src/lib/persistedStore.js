import { useSyncExternalStore } from "react";

/**
 * A value kept in browser storage. `useValue` returns undefined on the server
 * and while hydrating, so callers can tell "not known yet" from "empty".
 *
 * @param area   "localStorage" or "sessionStorage"
 * @param clean  turns whatever was stored (or null) into a valid value
 */
export function createPersistedStore({ key, area = "localStorage", clean }) {
  const listeners = new Set();
  let value;

  function load() {
    try {
      return clean(JSON.parse(window[area].getItem(key)));
    } catch {
      return clean(null);
    }
  }

  function read() {
    if (value === undefined) value = load();
    return value;
  }

  function write(next) {
    value = next;
    try {
      window[area].setItem(key, JSON.stringify(next));
    } catch {
      // Storage can be unavailable; the value then lasts until the page closes.
    }
    listeners.forEach((listener) => listener());
  }

  // Keeps other open tabs in step.
  function handleStorage(event) {
    if (event.key !== key && event.key !== null) return;
    value = load();
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener) {
    if (listeners.size === 0) window.addEventListener("storage", handleStorage);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0)
        window.removeEventListener("storage", handleStorage);
    };
  }

  const useValue = () => useSyncExternalStore(subscribe, read, () => undefined);

  return { read, write, useValue };
}
