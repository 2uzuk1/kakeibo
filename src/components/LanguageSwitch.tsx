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
import { useLocale } from "next-intl";

export function LanguageSwitch() {
  const locale = useLocale();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="size-13"
        render={<Button variant="ghost" size="icon" />}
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
