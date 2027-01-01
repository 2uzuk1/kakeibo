"use client";

import { useFormatter } from "next-intl";
import { timeZone } from "@/i18n/config";

export function TodayStamp() {
  const format = useFormatter();
  const today = new Date();
  const dayFormatter = new Intl.DateTimeFormat("en", {
    day: "numeric",
    timeZone,
  });

  return (
    <div className="flex size-16 flex-col items-center justify-center bg-primary text-primary-foreground">
      <span className="text-xs">
        {format.dateTime(today, { month: "short" })}
      </span>
      <span className="text-2xl/none font-semibold">
        {dayFormatter.format(today)}
      </span>
    </div>
  );
}
