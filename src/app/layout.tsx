import type { Metadata } from "next";
import clsx from "clsx";
import { dmSerif, mrDafoe, outfit } from "@/lib/fonts";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { PageTransition } from "@/components/motion/PageTransition";
import { Cursor } from "@/components/motion/Cursor";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { Toast } from "@/components/ui/Toast";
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
      <body>
        <SmoothScroll>
          <PageTransition>
            <SiteHeader />
            {children}
            <Footer />
            <Cursor />
            <Toast />
          </PageTransition>
        </SmoothScroll>
      </body>
    </html>
  );
}
