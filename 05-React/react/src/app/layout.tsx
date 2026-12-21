import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AccessibilityBar from "@/components/AccessibilityBar";
import Header, { type NavItem } from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "React & Next.js — Pesquisa",
  description: "Pesquisa sobre TypeScript, React, Vite, React Router e Next.js",
};

const links: NavItem[] = [
  { href: "/", label: "Início" },
  { href: "/transpilacao", label: "Transpilação" },
  { href: "/react-vite", label: "React + Vite" },
  { href: "/react-router", label: "React Router" },
  { href: "/app-router", label: "App Router" },
  { href: "/pages-router", label: "Pages Router" },
  { href: "/server-client", label: "Server e Client" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-800">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-slate-900 focus:ring-4 focus:ring-blue-800"
        >
          Pular para o conteúdo
        </a>
        <AccessibilityBar />
        <Header items={links} />
        <main id="conteudo" tabIndex={-1} className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
