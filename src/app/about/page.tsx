import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { CallButton, CTAButton } from "@/components/CTAButton";
import { EmergencyCTA } from "@/components/EmergencyCTA";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ArrowIcon, PinIcon } from "@/components/icons";
import { services, site } from "@/data/site";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About",
  description:
    "KS Plumbing Services is a plumbing and heating business based in Portlaoise, Co. Laois. Here is what it does and how to get in touch.",
  alternates: { canonical: "/about" },
};

/**
 * About page.
 *
 * Short on purpose. The business publishes no founding date, no team, no
 * qualifications and no company history, so none are written here. What it does
 * publish — the trade, the town, the promise and its customers' own words — is
 * what this page is built from.
 */
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={`${site.name}, Portlaoise`}
        body={<p>{site.tagline}.</p>}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="section">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow">Who you are calling</p>
                <div className="mt-6 space-y-5 text-lg leading-relaxed text-mute">
                  <p>
                    {site.name} is a plumbing and heating business based in{" "}
                    {site.locality}, {site.county}. The work falls into three
                    areas: general plumbing, heating systems, and emergency
                    repairs.
                  </p>
                  <p>
                    On the plumbing side that means repairs and maintenance,
                    leak detection, tap and toilet fixes, pipe installation,
                    water pressure tuning and full bathroom plumbing. On the
                    heating side it means oil boiler setup and maintenance,
                    central heating systems, radiator upgrades and power
                    flushing.
                  </p>
                  <p>
                    The promise the business makes is a plain one:{" "}
                    <span className="font-medium text-navy-900">
                      efficient solutions, fair rates, and expert care for every
                      property project.
                    </span>
                  </p>
                  <p>
                    Customers who have left reviews mention Kris by name, and one
                    writes about coming back for several jobs over the years. You
                    can{" "}
                    <Link
                      href="/reviews"
                      className="font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700"
                    >
                      read what they wrote
                    </Link>{" "}
                    in their own words.
                  </p>
                </div>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <CallButton size="lg" />
                  <CTAButton href="/our-work" variant="secondary" size="lg">
                    See recent work
                    <ArrowIcon className="size-[1.15em]" />
                  </CTAButton>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={140}>
                <div className="overflow-hidden rounded-xl border border-line">
                  <Image
                    src="/images/boiler-replacement.jpg"
                    alt="Hot water cylinder and heating controls with copper pipework, from a KS Plumbing Services boiler replacement"
                    width={1050}
                    height={1400}
                    sizes="(min-width: 1024px) 38vw, 92vw"
                    className="aspect-3/4 w-full object-cover"
                  />
                </div>

                <div className="mt-6 rounded-xl border border-line bg-warm p-6">
                  <p className="flex items-center gap-2.5 font-display text-sm font-semibold uppercase tracking-[0.14em] text-navy-950">
                    <PinIcon className="size-5 text-brand-600" />
                    Contact
                  </p>
                  <dl className="mt-5 space-y-4 text-[0.9375rem]">
                    <div>
                      <dt className="text-mute">Business</dt>
                      <dd className="mt-0.5 font-semibold text-navy-950">
                        {site.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-mute">Based in</dt>
                      <dd className="mt-0.5 font-semibold text-navy-950">
                        {site.locality}, {site.county}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-mute">Phone</dt>
                      <dd className="mt-0.5">
                        <a
                          href={site.phoneHref}
                          className="font-display text-xl font-bold text-navy-950 transition-colors hover:text-brand-600"
                        >
                          {site.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      <section className="section border-t border-line bg-warm">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="At a glance"
              title="The three areas of work"
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 90}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group block h-full rounded-xl border border-line bg-white p-7 transition duration-300 hover:border-brand-100 hover:shadow-card"
                >
                  <h3 className="text-xl">{service.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-mute">
                    {service.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-brand-600">
                    Read more
                    <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EmergencyCTA />

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
    </>
  );
}
