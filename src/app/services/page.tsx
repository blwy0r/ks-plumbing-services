import type { Metadata } from "next";
import Image from "next/image";

import { CallButton, CTAButton } from "@/components/CTAButton";
import { EmergencyCTA } from "@/components/EmergencyCTA";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { installAndRepairItems, services, site } from "@/data/site";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Plumbing & Heating Services in Portlaoise",
  description:
    "General plumbing, heating systems and emergency repairs from KS Plumbing Services in Portlaoise, Co. Laois. Call 087 690 3590.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Plumbing & heating services in Portlaoise"
        body={
          <p>
            {site.name} works across three areas: general plumbing, heating
            systems and emergency repairs. Everything listed below is the work
            the business itself sets out — nothing more.
          </p>
        }
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <CallButton size="lg" />
          <CTAButton href="/contact" variant="onDark" size="lg">
            Send an enquiry
            <ArrowIcon className="size-[1.15em]" />
          </CTAButton>
        </div>
      </PageHero>

      {/* Quick jump list — useful on a phone, where the page is long. */}
      <nav aria-label="Services on this page" className="border-b border-line bg-warm">
        <div className="container-page flex gap-2 overflow-x-auto py-4">
          {services.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-medium text-navy-950 ring-1 ring-line transition hover:ring-brand-600"
            >
              {service.title}
            </a>
          ))}
        </div>
      </nav>

      {services.map((service, index) => {
        const flipped = index % 2 === 1;

        return (
          <section
            key={service.slug}
            id={service.slug}
            className={`section scroll-mt-28 ${index % 2 === 1 ? "bg-warm" : ""} ${
              index > 0 ? "border-t border-line" : ""
            }`}
          >
            <div className="container-page">
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal className={flipped ? "lg:order-2" : ""}>
                  <p className="eyebrow">
                    {String(index + 1).padStart(2, "0")} — Service
                  </p>
                  <h2 className="mt-4 text-3xl leading-[1.12] sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-mute">
                    {service.description}
                  </p>

                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-lg border border-line bg-white px-4 py-3.5 text-[0.9375rem] text-navy-900"
                      >
                        <CheckIcon className="mt-[0.2rem] size-4 shrink-0 text-brand-600" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <CallButton />
                    <CTAButton href="/contact" variant="secondary">
                      Ask about {service.title.toLowerCase()}
                    </CTAButton>
                  </div>
                </Reveal>

                <Reveal delay={120} className={flipped ? "lg:order-1" : ""}>
                  <div className="overflow-hidden rounded-xl border border-line bg-white">
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      width={service.image.width}
                      height={service.image.height}
                      sizes="(min-width: 1024px) 45vw, 92vw"
                      className="aspect-4/3 w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 text-sm text-mute">
                    A photograph from a recent {site.name} job.
                  </p>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      {/* ------------------------------------------------------------------ */}
      <section className="section border-t border-line">
        <div className="container-page">
          <Reveal>
            <div className="rounded-xl border border-line bg-warm p-8 md:p-12">
              <p className="eyebrow">Installed &amp; repaired</p>
              <h2 className="mt-4 max-w-2xl text-3xl leading-[1.12] sm:text-4xl">
                Installation and repair of toilets, taps, valves, sinks,
                radiators and hot water cylinders
              </h2>
              <ul className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {installAndRepairItems.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-line bg-white px-4 py-4 text-center text-[0.9375rem] font-medium text-navy-900"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-[0.9375rem] text-mute">
                If the job you have in mind is not listed on this page, call{" "}
                {site.phoneDisplay} and describe it.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <EmergencyCTA />

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
    </>
  );
}
