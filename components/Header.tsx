"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/site";

// Sits over the hero video. Transparent at the top of the page, then turns
// solid once the visitor scrolls so the links stay readable over content.
export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 motion-reduce:transition-none ${
        scrolled ? "border-ink/10 bg-bg" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-6 px-6">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-[-0.02em]"
        >
          Ember<span className="text-primary">.</span>
        </a>

        <nav aria-label="Main">
          <ul className="flex items-center gap-5 min-[900px]:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.95rem] text-ink/85 transition-colors duration-200 hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
