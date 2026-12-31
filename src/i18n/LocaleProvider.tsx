"use client";

import { NextIntlClientProvider } from "next-intl";
import pt from "@/messages/pt.json";
import ja from "@/messages/ja.json";
import en from "@/messages/en.json";
import { timeZone, type Locale } from "@/i18n/config";
import { useSyncExternalStore, useEffect } from "react";
import {
  readLocale,
  readDefaultLocale,
  subscribeToLocale,
} from "@/i18n/localeStorage";

const messagesByLocale: Record<Locale, typeof pt> = { pt, en, ja };

type Props = {
  children: React.ReactNode;
};

export function LocaleProvider({ children }: Props) {
  const locale = useSyncExternalStore(
    subscribeToLocale,
    readLocale,
    readDefaultLocale,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messagesByLocale[locale]}
      timeZone={timeZone}
    >
      {children}
    </NextIntlClientProvider>
  );
}
