"use client";

import { useState } from "react";
import Logo from "./Logo";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-rule bg-background">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Home">
          <Logo size={28} />
          <span className="hidden text-base font-medium sm:block">Lucas Cummings</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-base hover:underline hover:underline-offset-2">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="text-base hover:underline hover:underline-offset-2">
            Contact
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="border border-foreground px-3 py-1.5 text-sm md:hidden"
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-rule px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-base">
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="text-base">
              Contact
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
