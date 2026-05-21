"use client";

import { navigation } from "@/lib/data";
import { cn } from "@/lib/utils";
import { SrcTrustLogo } from "@/components/shared/src-trust-logo";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#ece6df] bg-white/95 backdrop-blur-md">
      <div className="section-shell flex min-h-[84px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <SrcTrustLogo tagline="Education, Care, Dignity" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 transition hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="#donate"
            className="warm-button"
          >
            Take Action
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#ded7d0] bg-white text-ink"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-[#ece6df] transition-all duration-300 lg:hidden",
          open ? "max-h-[420px]" : "max-h-0"
        )}
      >
        <div className="section-shell flex flex-col gap-5 py-5">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#donate"
            className="warm-button text-center"
            onClick={() => setOpen(false)}
          >
            Take Action
          </Link>
        </div>
      </div>
    </header>
  );
}
