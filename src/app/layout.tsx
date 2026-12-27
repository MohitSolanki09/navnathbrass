import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import "./globals.css";

const montserrat = localFont({
  src: "../../public/fonts/montserrat-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} | Coming Soon`,
  description: site.description,
  openGraph: {
    title: `${site.name} | Coming Soon`,
    siteName: site.name,
    description: site.description,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={montserrat.className}>{children}</body>
    </html>
  );
}
