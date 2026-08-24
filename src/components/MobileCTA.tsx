"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { PhoneIcon } from "@/components/icons";
import { site } from "@/data/site";

/**
 * Sticky action bar for phones: one tap to call, one tap to enquire.
 *
 * A customer standing over a leak should never have to hunt for the number.
 * Only the two contact routes the business actually publishes are offered —
 * there is no WhatsApp button, because no WhatsApp number is published.
 */
export function MobileCTA() {
  const pathname = usePathname();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-800/60 bg-navy-950/97 backdrop-blur-md md:hidden print:hidden">
      <div className="grid grid-cols-[1.4fr_1fr] gap-2 px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        <a
          href={site.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-600 px-4 py-3 text-[0.9375rem] font-semibold text-white active:translate-y-px"
        >
          <PhoneIcon className="size-[1.15em]" />
          Call now
        </a>
        <Link
          href="/contact"
          aria-current={pathname === "/contact" ? "page" : undefined}
          className="inline-flex items-center justify-center rounded-md px-4 py-3 text-[0.9375rem] font-semibold text-white ring-1 ring-white/25 active:translate-y-px"
        >
          Enquire
        </Link>
      </div>
    </div>
  );
}
