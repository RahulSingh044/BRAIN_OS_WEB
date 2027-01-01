"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Download, Menu, X } from "lucide-react";
import Link from "next/link";

const navigationGroups = [
  {
    label: "Product",
    links: [
      { href: "/#features", label: "Features" },
      { href: "/#architecture", label: "Architecture" },
      { href: "/#security", label: "Security" },
      { href: "/download", label: "Download" },
    ],
  },
  {
    label: "Resources",
    links: [
      { href: "/docs", label: "Docs" },
      { href: "/browser-extension", label: "Browser extension" },
    ],
  },
  {
    label: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
];
export default function BrainOSNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    const closeOnWideScreen = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };
    const wideScreenQuery = window.matchMedia("(min-width: 1100px)");

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    wideScreenQuery.addEventListener("change", closeOnWideScreen);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
      wideScreenQuery.removeEventListener("change", closeOnWideScreen);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="fixed z-50 flex w-full select-none items-center justify-between border-b border-white/[0.08] bg-[#0d0d0d]/95 px-4 py-3.5 font-sans text-white shadow-lg shadow-black/10 backdrop-blur-md sm:px-6 md:px-12">
        <Link
          href="/"
          className="brand-link flex items-center space-x-3 cursor-pointer"
        >
          <span className="brand-logo relative inline-flex h-10 w-10 shrink-0">
            <Image
              src="/brainos-logo-lime.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
              priority
            />
            <Image
              src="/brainos-logo-lime.png"
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              className="brand-logo-white h-10 w-10 object-contain"
              priority
            />
          </span>
          <span className="brand-name relative text-xl font-bold tracking-tight text-white">
            Brain OS
            <span aria-hidden="true" className="brand-name-lime">
              Brain OS
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="navbar-enter hidden items-center gap-5 text-sm font-medium min-[1100px]:flex">
          {navigationGroups.map((group, groupIndex) => (
            <div key={group.label} className="flex items-center gap-5">
              {groupIndex > 0 && <span aria-hidden="true" className="h-4 w-px bg-white/10" />}
              {group.links.map((link, linkIndex) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{ animationDelay: `${(groupIndex * 4 + linkIndex) * 35}ms` }}
                  className="navbar-link navbar-link-enter py-2 text-white/65 hover:text-white focus-visible:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="flex items-center">
          <Link
            href="/pre-register"
            className="hidden min-[1100px]:inline-flex items-center justify-center gap-2 rounded-lg bg-brand-lime px-5 py-2.5 text-sm font-semibold text-neutral-950 shadow-lg shadow-lime-400/15 transition duration-200 hover:-translate-y-0.5 hover:bg-lime-300 hover:shadow-lime-400/25 active:translate-y-0 active:scale-[0.98]"
          >
            <Download aria-hidden="true" className="h-4 w-4" />
            Pre-register
          </Link>
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="compact-navigation"
            onClick={() => setIsMenuOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition duration-200 hover:border-brand-lime/50 hover:bg-white/10 hover:text-brand-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime min-[1100px]:hidden"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] min-[1100px]:hidden ${
          isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <button
          type="button"
          aria-label="Close navigation menu"
          tabIndex={isMenuOpen ? 0 : -1}
          onClick={() => setIsMenuOpen(false)}
          className={`absolute inset-0 h-full w-full bg-black/60 backdrop-blur-[2px] transition-opacity duration-300 motion-reduce:transition-none ${
            isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />
        <aside
          id="compact-navigation"
          role="dialog"
          aria-modal={isMenuOpen}
          aria-hidden={!isMenuOpen}
          aria-labelledby="compact-navigation-title"
          inert={!isMenuOpen}
          className={`absolute right-0 top-0 z-10 flex h-full w-[min(22rem,calc(100vw-2rem))] flex-col border-l border-white/10 bg-[#141412] p-6 text-white shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:p-8 ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
            <div className="mb-10 flex items-center justify-between">
              <h2
                id="compact-navigation-title"
                className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-300"
              >
                Brain OS
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setIsMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Main navigation" className="flex flex-col gap-6 overflow-y-auto">
              {navigationGroups.map((group, groupIndex) => (
                <div key={group.label}>
                  <p className="mb-1 px-1 text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-zinc-600">{group.label}</p>
                  {group.links.map((link, linkIndex) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      style={{ transitionDelay: isMenuOpen ? `${(groupIndex * 3 + linkIndex) * 35}ms` : "0ms" }}
                      className={`mobile-nav-link block border-b border-white/[0.07] py-3 text-base font-medium text-zinc-300 transition duration-200 hover:pl-2 hover:text-brand-lime focus-visible:text-brand-lime motion-reduce:transition-none ${isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              ))}
            </nav>

            <Link
              href="/pre-register"
              onClick={() => setIsMenuOpen(false)}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-lime px-5 py-3.5 text-sm font-semibold text-neutral-950 transition duration-200 hover:-translate-y-0.5 hover:bg-lime-300 active:translate-y-0"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              Pre-register
            </Link>
        </aside>
      </div>
    </>
  );
}
