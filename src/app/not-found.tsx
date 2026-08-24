import type { Metadata } from "next";

import { CallButton, CTAButton } from "@/components/CTAButton";
import { ArrowIcon } from "@/components/icons";
import { navigation, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section bg-navy-950">
      <div className="container-page">
        <p className="eyebrow eyebrow-light">404</p>
        <h1 className="mt-4 max-w-2xl text-4xl leading-[1.1] text-white sm:text-5xl">
          That page could not be found
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
          The page you were looking for is not here. If you need a plumber, the
          quickest thing to do is call {site.phoneDisplay}.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <CallButton size="lg" />
          <CTAButton href="/" variant="onDark" size="lg">
            Back to the homepage
            <ArrowIcon className="size-[1.15em]" />
          </CTAButton>
        </div>

        <nav aria-label="Site pages" className="mt-14 border-t border-white/12 pt-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
