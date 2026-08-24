import Image from "next/image";
import Link from "next/link";

import { PhoneIcon, PinIcon } from "@/components/icons";
import { navigation, services, site } from "@/data/site";

/**
 * Footer.
 *
 * Carries only the contact details the business publishes: its name, the town
 * and county it is based in, and its phone number. No email address, opening
 * hours or social profiles appear, because none are published.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-800/50 bg-navy-950 text-slate-300">
      <div className="container-page py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-flex rounded-lg bg-white px-4 py-3">
              <Image
                src="/images/logo.png"
                alt={site.name}
                width={900}
                height={664}
                className="h-12 w-auto"
              />
            </div>
            <p className="mt-6 max-w-sm leading-relaxed text-slate-400">
              {site.tagline}
            </p>

            <div className="mt-7 space-y-3">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-3 font-display text-xl font-bold text-white transition-colors hover:text-brand-500"
              >
                <PhoneIcon className="size-5 text-brand-500" />
                {site.phoneDisplay}
              </a>
              <p className="flex items-center gap-3 text-slate-400">
                <PinIcon className="size-5 text-brand-500" />
                {site.locality}, {site.county}, {site.country}
              </p>
            </div>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-white">
              Pages
            </h2>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-white">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-slate-400">
              Plumbing and heating work in {site.locality}, {site.county}.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-navy-800/60 pt-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.name} {year}
          </p>
          <Link
            href="/privacy-policy"
            className="transition-colors hover:text-white"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
