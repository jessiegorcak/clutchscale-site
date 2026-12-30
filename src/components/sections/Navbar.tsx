"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const LINKS = [
  { label: "Services", href: "/#services" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Work", href: "/#work" },
  { label: "Cinematic Hub", href: "/cinematic-hub" },
  { label: "Packages", href: "/#packages" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-ink/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="ClutchScale Home">
          <img
            src="/brand/lockup-heat.svg"
            alt="ClutchScale"
            className="h-8 w-auto sm:h-9"
            width={152}
            height={36}
          />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Primary Navigation">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="relative whitespace-nowrap py-1 text-sm font-medium text-lilacMist transition-colors duration-200 hover:text-porcelainText after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-clutch-heat after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/#contact"
            className="btn-clutch-heat inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide"
          >
            Book a Build
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-inkCard text-porcelainText lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-lilacMist hover:bg-white/[0.06] hover:text-porcelainText"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="btn-clutch-heat mt-2 inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold"
            >
              Book a Build
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
          <div className="scroll-progress-bar" aria-hidden="true" />
    </header>
  );
}
