import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Shrikant Adsule — Lead Full-Stack Engineer | NestJS, TypeScript, React & PostgreSQL",
  description:
    "Portfolio of Shrikant Adsule, Lead Full-Stack Engineer with 11+ years of experience in React, Next.js, TypeScript, Node.js, NestJS, and PostgreSQL.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} antialiased selection:bg-sky-500/30 selection:text-sky-200`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
