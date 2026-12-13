import ButtonLink from "@/components/ButtonLink";
import { navLinks } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-bg">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-6">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-[-0.02em]"
        >
          Ember<span className="text-primary">.</span>
        </a>

        <nav aria-label="Main" className="flex items-center gap-8">
          <ul className="hidden items-center gap-7 min-[900px]:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.95rem] text-muted transition-colors duration-200 hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href="#coffee" className="h-10 px-4">
            Shop coffee
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
