"use client";

import { useFormatter } from "next-intl";
import { timeZone } from "@/i18n/config";
import { useSyncExternalStore } from "react";
import { readToday, readTodayAtBuild, subscribeToToday } from "@/lib/today";

export function TodayStamp() {
  const format = useFormatter();
  const today = useSyncExternalStore(
    subscribeToToday,
    readToday,
    readTodayAtBuild,
  );
  const dayFormatter = new Intl.DateTimeFormat("en", {
    day: "numeric",
    timeZone,
  });

  if (today === null) {
    return <div className="size-16 bg-primary" />;
  }

  const date = new Date(today);

  return (
    <div className="flex size-16 flex-col items-center justify-center bg-primary text-primary-foreground">
      <span className="text-xs">
        {format.dateTime(date, { month: "short" })}
      </span>
      <span className="text-2xl/none font-semibold">
        {dayFormatter.format(date)}
      </span>
    </div>
  );
}
