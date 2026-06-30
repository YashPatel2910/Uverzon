"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import ServicesMenu from "./ServicesMenu";
import Icon from "@/components/ui/Icon";

// Left-of-Services and right-of-Services links; Services itself is the mega menu.
const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services", mega: true },
  { href: "/success-stories", label: "Success Stories" },
  { href: "/plans", label: "Plans" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ companyName, services = [] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const pathname = usePathname();

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open; collapse sub-menu on close
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) setMobileServices(false);
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-[var(--line)] bg-white/90 backdrop-blur-xl"
          : "border-b border-transparent bg-white/0"
      }`}
    >
      <nav className="container-x flex items-center justify-between py-4">
        <Link href="/" className="group flex items-center gap-3">
          <Logo className="h-9 w-9 transition-transform duration-300 group-hover:rotate-[-6deg]" />
          <span className="font-display text-lg font-bold text-ink">
            {companyName}
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) =>
            link.mega ? (
              <li key={link.href}>
                <ServicesMenu services={services} />
              </li>
            ) : (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`group relative text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "text-ink"
                      : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-[var(--ink)] transition-all duration-300 ${
                      isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              </li>
            )
          )}
        </ul>

        <Link href="/contact" className="hidden btn btn-primary !min-h-[44px] !px-5 lg:inline-flex">
          Get Started
        </Link>

        <button
          type="button"
          className="relative z-50 inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-6 flex-col items-end gap-1.5">
            <span
              className={`h-0.5 rounded bg-current transition-all duration-300 ${
                open ? "w-6 translate-y-2 rotate-45" : "w-6"
              }`}
            />
            <span
              className={`h-0.5 w-4 rounded bg-current transition-all duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-0.5 rounded bg-current transition-all duration-300 ${
                open ? "w-6 -translate-y-2 -rotate-45" : "w-5"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu — full-screen opaque panel above the header */}
      <div
        className={`fixed inset-0 z-[60] bg-[var(--bg)] transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {/* menu header: logo + close, mirrors the bar */}
        <div className="container-x flex items-center justify-between py-4">
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
            <Logo className="h-9 w-9" />
            <span className="font-display text-lg font-bold text-ink">{companyName}</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="container-x flex h-[calc(100%-4.5rem)] flex-col gap-1 overflow-y-auto pb-10 pt-2">
          {links.map((link, i) => {
            const delay = open ? `${i * 50 + 100}ms` : "0ms";
            const slide = `transform transition-all duration-500 ${
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`;

            if (link.mega) {
              return (
                <div key={link.href} style={{ transitionDelay: delay }} className={`${slide} border-b border-[var(--line)]`}>
                  <button
                    type="button"
                    onClick={() => setMobileServices((v) => !v)}
                    aria-expanded={mobileServices}
                    className={`flex w-full items-center justify-between py-4 font-display text-2xl font-bold ${
                      isActive(link.href) ? "text-[var(--accent-2)]" : "text-ink"
                    }`}
                  >
                    {link.label}
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 12 12"
                      fill="none"
                      className={`text-ink-3 transition-transform duration-300 ${mobileServices ? "rotate-180" : ""}`}
                    >
                      <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-out"
                    style={{ gridTemplateRows: mobileServices ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-1 gap-1 pb-4 sm:grid-cols-2">
                        {services.map((s) => (
                          <Link
                            key={s.id}
                            href={`/services/${s.slug || s.id}`}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-[var(--bg-soft)]"
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--ink)] text-white">
                              <Icon name={s.icon} className="h-4 w-4" />
                            </span>
                            <span className="text-sm font-semibold text-ink">{s.title}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: delay }}
                className={`${slide} border-b border-[var(--line)] py-4 font-display text-2xl font-bold ${
                  isActive(link.href) ? "text-[var(--accent-2)]" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-6 w-full"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
