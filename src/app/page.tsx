"use client";

import { useTranslations } from "next-intl";
import { LanguageSwitch } from "@/components/LanguageSwitch";

export default function Home() {
  const t = useTranslations("home");

  return (
    <main className="flex justify-center p-4">
      <div className="flex flex-col border rounded-2xl gap-2 p-4 border-border bg-card w-full max-w-2xl text-center">
        <LanguageSwitch />
        <h1 className="text-primary text-4xl font-heading">{t("greetings")}</h1>
        <p className="text-muted-foreground">{t("description")}</p>
        <button
          type="button"
          className="rounded-lg bg-primary px-4 py-3 text-primary-foreground"
        >
          {t("save")}
        </button>
      </div>
    </main>
  );
}
