import Link from "next/link";
import Logo from "./Logo";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/success-stories", label: "Success Stories" },
  { href: "/plans", label: "Plans" },
  { href: "/contact", label: "Contact" },
];

export default function Footer({ company }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[var(--ink)] text-white">
      <div className="container-x relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <span className="font-display text-xl font-bold text-white">
                {company?.name}
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {company?.tagline}. Smart recruitment, faster hiring, and
              dependable staffing solutions across the USA.
            </p>
            <Link href="/contact" className="btn btn-light mt-7 !min-h-[46px] !px-6 !text-sm">
              Book a free consultation
            </Link>
          </div>

          <nav>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
              Navigate
            </p>
            <ul className="mt-5 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
              Get in touch
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${company?.email}`}
                  className="text-white/80 transition-colors hover:text-white"
                >
                  {company?.email}
                </a>
              </li>
              <li className="text-white/80">{company?.phone}</li>
              <li className="text-white/50">{company?.address}</li>
              {company?.linkedin && (
                <li>
                  <a
                    href={company.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06C20.3 8.58 22 10.46 22 14.2V21h-4v-6.02c0-1.44-.03-3.28-2-3.28-2 0-2.3 1.56-2.3 3.17V21H9V9Z" />
                    </svg>
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-sm text-white/50">
            © {year} {company?.name}. All rights reserved.
          </p>
          <p className="text-sm text-white/50">
            Built for talent, designed for trust.
          </p>
        </div>
      </div>
    </footer>
  );
}
