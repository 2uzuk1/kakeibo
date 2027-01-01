import { timeZone } from "@/i18n/config";

export function readToday() {
  const today = new Date();
  const formatter = new Intl.DateTimeFormat("sv-SE", { timeZone });

  return formatter.format(today);
}

export function readTodayAtBuild() {
  return null;
}

export function subscribeToToday(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => {
    document.removeEventListener("visibilitychange", callback);
  };
}
