import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const poppins = localFont({
  src: "../../public/fonts/poppins-latin-600-normal.woff2",
  variable: "--font-poppins",
  weight: "600",
  display: "swap",
});

const inter = localFont({
  src: "../../public/fonts/inter-latin-400-normal.woff2",
  variable: "--font-inter",
  weight: "400",
  display: "swap",
});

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
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className={montserrat.className}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
