import type { Metadata } from "next";
import { connection } from "next/server";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/providers/query.provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // No tenant name in the code (F19).
  title: "Road safety training",
  description: "Road safety training and certificate for two-wheeler riders",
};

// @fix DEF-PLT-017: each page is rendered for its request, so that its scripts carry the nonce of that answer. A page written
// at build time has none, and the security policy refuses all of its scripts. Do not add `cacheComponents` while the nonce is used.
export default async function RootLayout({ children }: LayoutProps<"/">) {
  await connection();
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
