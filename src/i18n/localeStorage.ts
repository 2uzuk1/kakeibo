import {
  resolveLocale,
  localeStorageKey,
  type Locale,
  defaultLocale,
} from "./config";

export function readLocale(): Locale {
  const savedLocale = localStorage.getItem(localeStorageKey);
  return resolveLocale(savedLocale);
}

export function readDefaultLocale(): Locale {
  return defaultLocale;
}

export function saveLocale(locale: Locale): void {
  localStorage.setItem(localeStorageKey, locale);
  window.dispatchEvent(new StorageEvent("storage"));
}

export function subscribeToLocale(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("storage", callback);
  };
}
