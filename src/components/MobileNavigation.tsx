"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { CallButton, CTAButton } from "@/components/CTAButton";
import { ArrowIcon, PinIcon } from "@/components/icons";
import { navigation, site } from "@/data/site";

/**
 * Full-width drop-down navigation for small screens.
 *
 * Handles the things a plain toggle usually forgets: Escape closes it, focus is
 * moved into the panel and trapped while it is open, and the page behind it
 * cannot scroll.
 */
export function MobileNavigation({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a, button")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-navigation"
      ref={panelRef}
      hidden={!open}
      className="border-t border-line bg-white lg:hidden"
    >
      <nav aria-label="Mobile" className="container-page py-4">
        <ul className="divide-y divide-line">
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
                  onClick={onClose}
                  className={`flex items-center justify-between py-3.5 text-lg font-medium ${
                    active ? "text-brand-600" : "text-navy-950"
                  }`}
                >
                  {item.label}
                  <ArrowIcon className="size-4 text-mute" />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 grid gap-2.5 pb-2">
          <CallButton size="lg" />
          <CTAButton href="/contact" variant="secondary" size="lg">
            Send an enquiry
          </CTAButton>
          <p className="flex items-center justify-center gap-2 pt-1 text-sm text-mute">
            <PinIcon className="size-4 text-brand-600" />
            {site.locality}, {site.county}
          </p>
        </div>
      </nav>
    </div>
  );
}
