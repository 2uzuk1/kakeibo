"use client";

import { useTranslations, useFormatter } from "next-intl";
import { Button } from "@/components/ui/button";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { TodayStamp } from "@/components/TodayStamp";
import { KakeiboSeal } from "@/components/KakeiboSeal";

export default function Home() {
  const t = useTranslations("home");
  const format = useFormatter();

  return (
    <main className="flex flex-col w-full max-w-md mx-auto flex-1 min-[448px]:border-x">
      <header className="grid grid-cols-[4rem_1fr_auto] gap-px border-b bg-border">
        <TodayStamp />
        <h1 className="text-4xl flex items-center pl-5 bg-background font-heading">
          {t("title")}
        </h1>
        <div className="flex items-center justify-center bg-background">
          <LanguageSwitch />
        </div>
      </header>
      <section className="grid grid-cols-[1fr_4rem] border-b pr-4">
        <div className="flex min-h-36 flex-col justify-end bg-background p-4">
          <h2 className="text-muted-foreground">{t("monthTotal")}</h2>
          <p className="text-4xl font-semibold">¥{format.number(48250)}</p>
        </div>
        <KakeiboSeal />
      </section>
      <div className="flex flex-col gap-4 p-4 text-center">
        <p className="text-muted-foreground">{t("description")}</p>
        <Button>{t("newExpense")}</Button>
      </div>
    </main>
  );
}
