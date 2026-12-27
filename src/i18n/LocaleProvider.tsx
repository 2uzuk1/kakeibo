"use client";

import { NextIntlClientProvider } from "next-intl";
import pt from "@/messages/pt.json";
import { defaultLocale, timeZone } from "@/i18n/config";

type Props = {
  children: React.ReactNode;
};

export function LocaleProvider({ children }: Props) {
  return (
    <NextIntlClientProvider
      locale={defaultLocale}
      messages={pt}
      timeZone={timeZone}
    >
      {children}
    </NextIntlClientProvider>
  );
}
