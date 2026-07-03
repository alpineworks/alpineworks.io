import type { Metadata } from "next";
import { inter, jetbrainsMono, instrumentSerif } from "@/lib/fonts";
import "performative-ui/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "alpineworks.io — the Go module namespace for frontier infrastructure",
  description:
    "AI-native Go modules that signal how oversubscribed your homelab is. go get the future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
