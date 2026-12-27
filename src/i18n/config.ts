export const timeZone = "Asia/Tokyo";

export const locales = ["pt", "en", "ja"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

export const localeStorageKey = "kakeibo-locale";

export function resolveLocale(value: string | null): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export function isLocale(value: string | null): value is Locale {
  return locales.some((locale) => locale === value);
}
