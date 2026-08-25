import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import SmoothScroll from "@/components/motion/SmoothScroll";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Amit Thombare | Full-Stack Developer",
    template: "%s | Amit Thombare",
  },
  description:
    "Full-stack developer building production-style web applications with React, Next.js, TypeScript, Node.js, SQL, AI integrations and modern web technologies.",
  keywords: [
    "Amit Thombare",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Web Developer",
    "Software Developer",
  ],
  authors: [
    {
      name: "Amit Thombare",
    },
  ],
  creator: "Amit Thombare",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    type: "website",
    title: "Amit Thombare | Full-Stack Developer",
    description:
      "Production-style web applications from polished interfaces to authentication, APIs, databases and AI workflows.",
    siteName: "Amit Thombare Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amit Thombare | Full-Stack Developer",
    description:
      "Production-style web applications from polished interfaces to authentication, APIs, databases and AI workflows.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SmoothScroll />

        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        {children}
      </body>
    </html>
  );
}