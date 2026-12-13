import { navLinks, site } from "@/lib/site";

// Cached so the page can still be prerendered.
async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getYear();

  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-8 px-6 py-12 min-[900px]:flex-row min-[900px]:items-start min-[900px]:justify-between">
        <div>
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-[-0.02em]"
          >
            Ember<span className="text-primary">.</span>
          </a>
          <p className="mt-2 text-muted">{site.location}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-muted transition-colors duration-200 hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#enquire"
                className="text-muted transition-colors duration-200 hover:text-ink"
              >
                Enquire
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-2">
          <a
            href={`mailto:${site.email}`}
            className="text-ink/85 transition-colors duration-200 hover:text-primary"
          >
            {site.email}
          </a>
          <a
            href={site.instagram}
            className="text-ink/85 transition-colors duration-200 hover:text-primary"
          >
            Instagram
          </a>
        </div>
      </div>
      <p className="mx-auto max-w-[1120px] px-6 pb-10 text-sm text-muted">
        © {year} Ember Coffee Roasters
      </p>
    </footer>
  );
}
