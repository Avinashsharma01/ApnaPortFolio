"use client";
import { useState, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Menu, X, Sparkles } from "lucide-react";
import { Brand } from "./brand";
import { nav } from "@/data/site";

export function Announcement() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <aside className="announcement">
      <Sparkles size={14} />
      <span>
        <strong>Introducing ApnaPortFolio</strong> — Professional portfolios made
        for students.
      </span>
      <button aria-label="Dismiss announcement" onClick={() => setOpen(false)}>
        <X size={15} />
      </button>
    </aside>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  function links() {
    return nav.map(([name, href]) => (
      <Link
        key={name}
        href={href}
        aria-current={path === href ? "page" : undefined}
        onClick={() => setOpen(false)}
      >
        {name}
      </Link>
    ));
  }
  return (
    <header
      className="header"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap navrow">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links()}
        </nav>
        <div className="nav-actions">
          <Link href="/templates" className="nav-explore">
            Explore Templates
          </Link>
          <Link
            href="/get-started"
            className="btn primary small"
            onClick={() => setOpen(false)}
          >
            Get My Portfolio <ArrowRight size={15} />
          </Link>
          <button
            className="mobile-toggle"
            ref={toggle}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-controls="mobile-nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        className="mobile-nav"
        hidden={!open}
        aria-label="Mobile navigation"
      >
        {links()}
      </nav>
    </header>
  );
}
