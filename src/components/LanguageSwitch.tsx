"use client";

import { saveLocale } from "@/i18n/localeStorage";

export function LanguageSwitch() {
  return (
    <div className="flex border border-border justify-center gap-2 max-w-md">
      <button type="button" onClick={() => saveLocale("pt")}>
        Português
      </button>
      <button type="button" onClick={() => saveLocale("en")}>
        English
      </button>
      <button type="button" onClick={() => saveLocale("ja")}>
        日本語
      </button>
    </div>
  );
}
