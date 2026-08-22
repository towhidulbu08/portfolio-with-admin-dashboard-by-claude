"use client";

import { useState } from "react";
import { Menu, X, Terminal } from "lucide-react";

const TABS = [
  { href: "#about", label: "about.tsx" },
  { href: "#stack", label: "stack.json" },
  { href: "#experience", label: "experience.log" },
  { href: "#projects", label: "projects/" },
  { href: "#education", label: "education.md" },
  { href: "#services", label: "services.ts" },
  { href: "#contact", label: "contact.sh" },
];

export default function Navbar({ fullName }: { fullName: string }) {
  const [open, setOpen] = useState(false);
  const handle = fullName ? fullName.toLowerCase().replace(/\s+/g, "") : "you";

  return (
    <header className="fixed top-0 z-50 w-full border-b border-line bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-mono text-sm text-paper">
          <Terminal size={16} className="text-signal" />
          <span className="text-muted">~/</span>
          <span>{handle}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {TABS.map((t) => (
            <a
              key={t.href}
              href={t.href}
              className="rounded-sm px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:bg-ink-raised hover:text-paper"
            >
              {t.label}
            </a>
          ))}
          <a href="#contact" className="btn-signal ml-2 !py-1.5 !text-xs">
            Hire me
          </a>
        </nav>

        <button
          className="text-paper md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-line bg-ink px-6 py-3 md:hidden">
          {TABS.map((t) => (
            <a
              key={t.href}
              href={t.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-3 font-mono text-sm text-muted last:border-0 hover:text-paper"
            >
              {t.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
