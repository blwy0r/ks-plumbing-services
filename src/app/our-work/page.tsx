import type { Metadata } from "next";

import { CallButton, CTAButton } from "@/components/CTAButton";
import { EmergencyCTA } from "@/components/EmergencyCTA";
import { PageHero } from "@/components/PageHero";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/icons";
import { projects, site, workIntro } from "@/data/site";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Our Work — Recent Plumbing & Heating Projects",
  description:
    "Recent plumbing and heating work completed by KS Plumbing Services in Portlaoise, Co. Laois, including boiler replacement, bathroom pipework and radiator upgrades.",
  alternates: { canonical: "/our-work" },
};

/**
 * Portfolio page.
 *
 * Six projects — exactly the six the business publishes, with its own titles,
 * captions and photographs. No prices, dates, customer names or addresses are
 * shown, because none are published.
 */
export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={workIntro.heading}
        body={<p>{workIntro.body}</p>}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <CallButton size="lg" />
          <CTAButton href="/services" variant="onDark" size="lg">
            View services
            <ArrowIcon className="size-[1.15em]" />
          </CTAButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-page">
          <ProjectGallery projects={projects} />

          <Reveal>
            <p className="mt-12 max-w-3xl border-t border-line pt-8 text-[0.9375rem] leading-relaxed text-mute">
              These are job photographs taken by {site.name}, shown with the
              titles the business gives them. A project appearing here is a
              record of work completed — for what {site.name} offers, see the{" "}
              <a
                href="/services"
                className="font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700"
              >
                services page
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <EmergencyCTA
        title="Want something similar done?"
        body={`Call ${site.name} on ${site.phoneDisplay} and describe the job.`}
      />

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/our-work" },
        ])}
      />
    </>
  );
}
