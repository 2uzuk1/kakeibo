"use client";

import { saveLocale } from "@/i18n/localeStorage";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export function LanguageSwitch() {
  const t = useTranslations("languageSwitch");
  const locale = useLocale();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="h-16 w-13 border-0"
        render={<Button variant="ghost" size="icon" />}
        aria-label={t("label")}
      >
        <Globe className="size-5" />
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={locale}>
          <DropdownMenuRadioItem value="pt" onClick={() => saveLocale("pt")}>
            Português
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="en" onClick={() => saveLocale("en")}>
            English
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="ja" onClick={() => saveLocale("ja")}>
            日本語
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
