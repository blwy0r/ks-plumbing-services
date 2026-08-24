import Image from "next/image";

import { CallButton, CTAButton } from "@/components/CTAButton";
import { ArrowIcon, PinIcon } from "@/components/icons";
import { heroPromise, site } from "@/data/site";

/**
 * Homepage hero.
 *
 * Headline and supporting line restate what the existing website says the
 * business does and where it does it — plumbing and heating, in Portlaoise,
 * Co. Laois — with no added coverage area, availability or guarantee.
 *
 * The photograph is the business's own bathroom job, not stock imagery.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      <Image
        src="/images/bathroom-shower.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-85 brightness-110 saturate-[0.9]"
      />
      {/* Two-stop scrim: keeps the type at AAA contrast without flattening the photo. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-r from-navy-950 from-15% via-navy-950/82 via-52% to-navy-950/15"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-navy-950 to-transparent"
      />

      <div className="container-page relative py-18 md:py-24 lg:py-28">
        <div className="max-w-[46rem]">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[0.8125rem] font-medium text-brand-100 ring-1 ring-white/15 backdrop-blur-sm">
            <PinIcon className="size-4 text-brand-500" />
            {site.locality}, {site.county}
          </p>

          <h1 className="mt-6 text-[2.5rem] leading-[1.05] text-white sm:text-5xl lg:text-[4.25rem]">
            Plumbing &amp; heating services in Portlaoise
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200/95 md:text-xl">
            {heroPromise}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300/85">
            General plumbing, heating systems and emergency repairs for homes
            and properties in {site.locality}, {site.county}.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CallButton size="lg" />
            <CTAButton href="/contact" variant="onDark" size="lg">
              Send an enquiry
              <ArrowIcon className="size-[1.15em]" />
            </CTAButton>
          </div>

          <p className="mt-6 text-sm text-slate-400">
            Prefer to talk it through? Call {site.phoneDisplay} and describe the
            problem.
          </p>
        </div>
      </div>
    </section>
  );
}
