import type { Metadata } from "next";
import clsx from "clsx";
import { dmSerif, mrDafoe, outfit } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "DD Brand OS — Deer Designer",
  description: "A guide to the ideas, words, visuals, and little details that make the brand feel like us.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={clsx(dmSerif.variable, outfit.variable, mrDafoe.variable)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
