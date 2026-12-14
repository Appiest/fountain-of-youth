import type { Metadata } from "next";
import type { ReactNode } from "react";
import { talk } from "@/content/beats";
import { bodyFace } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `${talk.title} pitch`,
  description: `${talk.title}: reclaimed LA water in a refillable clay vessel.`,
  robots: { index: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bodyFace.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
