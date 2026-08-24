"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { CallButton } from "@/components/CTAButton";
import { CloseIcon } from "@/components/icons";
import { MobileNavigation } from "@/components/MobileNavigation";
import { navigation, site } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-b border-line bg-white/92 shadow-[0_1px_20px_-8px_rgba(7,21,33,0.25)] backdrop-blur-md"
          : "border-b border-transparent bg-white"
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-4 md:h-24">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-sm"
          aria-label={`${site.name} — home`}
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={900}
            height={664}
            priority
            className="h-13 w-auto md:h-16"
          />
          <span className="sr-only">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-md px-3.5 py-2 text-[0.9375rem] font-medium transition-colors ${
                      active
                        ? "text-navy-950"
                        : "text-mute hover:text-navy-950"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-brand-600 transition-transform duration-300 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/*
            Wrapped rather than given a `hidden` class: the button's own
            `inline-flex` would otherwise win the display conflict. On phones the
            sticky bar at the bottom carries the call action instead.
          */}
          <span className="hidden sm:block">
            <CallButton />
          </span>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex size-11 items-center justify-center rounded-md text-navy-950 ring-1 ring-line transition hover:bg-warm lg:hidden"
          >
            <span className="sr-only">
              {menuOpen ? "Close menu" : "Open menu"}
            </span>
            {menuOpen ? (
              <CloseIcon className="size-5" />
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <MobileNavigation
        open={menuOpen}
        onClose={() => {
          setMenuOpen(false);
          toggleRef.current?.focus();
        }}
      />
    </header>
  );
}
