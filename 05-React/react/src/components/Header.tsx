"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string };

export default function Header({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-blue-100/60 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-4 md:flex-row">
        <Link href="/" className="text-lg font-black uppercase tracking-[0.2em] text-blue-800">
          React &amp; Next.js
        </Link>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-medium">
          {items.map((item) => {
            const ativo = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={
                    ativo
                      ? "border-b-2 border-blue-800 pb-1 text-slate-900"
                      : "pb-1 text-slate-700 transition hover:text-slate-900"
                  }
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
