import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Songth",
  description: "AI-native, multi-tenant B2B SaaS — foundation skeleton.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
