"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navigation } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-taupe/70 bg-ivory/92 backdrop-blur-xl">
      <div className="luxury-container flex h-22 items-center justify-between gap-6">
        <Link href="/" className="group">
          <span className="block font-serif text-3xl font-semibold leading-none text-maroon">Tips & Tricks</span>
          <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.38em] text-muted-brown">Luxury Travel UAE</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-brown transition hover:text-maroon",
                pathname === item.href && "text-maroon",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center border border-taupe text-maroon lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-taupe bg-ivory lg:hidden">
          <nav className="luxury-container grid py-4">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-taupe/60 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-maroon"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
