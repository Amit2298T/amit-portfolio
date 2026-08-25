"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2 md:px-6 md:pt-5">
      <nav
        className="
          mx-auto flex max-w-[1180px] items-center justify-between
          rounded-xl border border-white/[0.08]
          bg-[#080b18]/80 px-3 py-1.5
          shadow-[0_12px_40px_rgba(0,0,0,0.22)]
          backdrop-blur-xl
          md:rounded-2xl md:px-5 md:py-3
        "
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold tracking-tight text-white md:h-9 md:w-9"
          aria-label="Amit Thombare home"
        >
          AT.
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-[var(--foreground-muted)] transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Link
            href="/resume/Amit-Thombare-Resume.pdf"
            target="_blank"
            className="button-primary min-h-9 px-4 py-2 text-xs"
          >
            Resume
            <ArrowUpRight size={14} strokeWidth={1.8} />
          </Link>
        </div>

        <button
          type="button"
          className="
            flex h-11 w-11 items-center justify-center
            rounded-xl border border-white/[0.08]
            bg-white/[0.03] text-white
            md:hidden
          "
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {menuOpen && (
        <div
          className="
            mx-auto mt-2 max-w-[1180px]
            rounded-2xl border border-white/[0.08]
            bg-[#080b18]/95 p-3
            shadow-[0_20px_60px_rgba(0,0,0,0.35)]
            backdrop-blur-xl
            md:hidden
          "
        >
          <div className="flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="
                  flex min-h-11 items-center rounded-xl px-3 py-2
                  text-sm text-[var(--foreground-muted)]
                  transition-colors
                  hover:bg-white/[0.04] hover:text-white
                "
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/resume/Amit-Thombare-Resume.pdf"
              target="_blank"
              className="button-primary mt-3"
              onClick={() => setMenuOpen(false)}
            >
              Resume
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
