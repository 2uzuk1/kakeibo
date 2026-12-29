"use client";

import { NextIntlClientProvider } from "next-intl";
import pt from "@/messages/pt.json";
import ja from "@/messages/ja.json";
import en from "@/messages/en.json";
import { defaultLocale, timeZone, type Locale } from "@/i18n/config";

const messagesByLocale: Record<Locale, typeof pt> = { pt, en, ja };

type Props = {
  children: React.ReactNode;
};

export function LocaleProvider({ children }: Props) {
  return (
    <NextIntlClientProvider
      locale={defaultLocale}
      messages={messagesByLocale[defaultLocale]}
      timeZone={timeZone}
    >
      {children}
    </NextIntlClientProvider>
  );
}
