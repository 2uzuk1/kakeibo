import type { Metadata } from "next";
import { IBM_Plex_Sans_JP, Yuji_Boku } from "next/font/google";
import "./globals.css";
import { defaultLocale } from "@/i18n/config";
import pt from "@/messages/pt.json";
import { LocaleProvider } from "@/i18n/LocaleProvider";

const yujiBoku = Yuji_Boku({
  variable: "--font-yuji-boku",
  weight: "400",
  subsets: ["latin"],
});

const plexSans = IBM_Plex_Sans_JP({
  variable: "--font-plex-sans",
  weight: ["400", "600"],
  preload: false,
});

export const metadata: Metadata = {
  title: pt.metadata.title,
  description: pt.metadata.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={defaultLocale}
      className={`${yujiBoku.variable} ${plexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
