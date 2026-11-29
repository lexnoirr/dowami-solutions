import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dowami Solutions | Website Design & Development in Kenya",
    template: "%s | Dowami Solutions",
  },
  description:
    "Dowami Solutions designs professional, mobile-friendly business websites, online stores and digital experiences for businesses in Nairobi and across Kenya.",
  openGraph: {
    title: "Dowami Solutions | Website Design & Development in Kenya",
    description:
      "Professional websites and practical digital solutions for businesses in Nairobi and across Kenya.",
    siteName: "Dowami Solutions",
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dowami Solutions | Website Design & Development in Kenya",
    description:
      "Professional websites and practical digital solutions for Kenyan businesses.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
