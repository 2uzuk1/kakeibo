import { resolveLocale, localeStorageKey, type Locale } from "./config";

export function readLocale(): Locale {
  const savedLocale = localStorage.getItem(localeStorageKey);
  return resolveLocale(savedLocale);
}

export function saveLocale(locale: Locale): void {
  localStorage.setItem(localeStorageKey, locale);
}
