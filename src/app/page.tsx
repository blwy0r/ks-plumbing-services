import type { Metadata } from "next";
import Link from "next/link";

import { CTAButton } from "@/components/CTAButton";
import { EmergencyCTA } from "@/components/EmergencyCTA";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { LocalArea } from "@/components/LocalArea";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TrustStrip } from "@/components/TrustStrip";
import { WhyChoose } from "@/components/WhyChoose";
import { ArrowIcon } from "@/components/icons";
import { projects, services, site, testimonials, workIntro } from "@/data/site";
import { JsonLd, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Plumber in Portlaoise, Co. Laois | ${site.name}`,
  description:
    "KS Plumbing Services provides general plumbing, heating systems and emergency repairs in Portlaoise, Co. Laois. Call 087 690 3590.",
  alternates: { canonical: "/" },
};

/**
 * Anton Z.'s review already anchors the "Why" section above, so a different
 * genuine review leads here and the rest follow beneath it.
 */
const featured = testimonials.find((review) => review.author === "Peter H.")!;
const moreReviews = testimonials.filter(
  (review) => review.author !== featured.author && review.author !== "Anton Z.",
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />

      {/* ---------------------------------------------------------------- */}
      <section className="section" id="services">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow="Our services"
                title="What KS Plumbing Services does"
                body="Three areas of work, described exactly as the business describes them."
              />
              <CTAButton href="/services" variant="ghost" className="shrink-0">
                View all services
                <ArrowIcon className="size-4" />
              </CTAButton>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:mt-14 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 90}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyChoose />

      {/* ---------------------------------------------------------------- */}
      <section className="section border-y border-line bg-warm" id="our-work">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <SectionHeading eyebrow="Our work" title={workIntro.heading} body={workIntro.body} />
              <CTAButton href="/our-work" variant="ghost" className="shrink-0">
                See all work
                <ArrowIcon className="size-4" />
              </CTAButton>
            </div>
          </Reveal>

          <div className="mt-12 md:mt-14">
            <ProjectGallery projects={projects} showFilters={false} />
          </div>
        </div>
      </section>

      <HowItWorks />

      {/* ---------------------------------------------------------------- */}
      <section className="relative isolate overflow-hidden bg-navy-950 section" id="reviews">
        <div
          aria-hidden
          className="absolute -left-40 top-1/3 size-[30rem] rounded-full bg-brand-600/12 blur-3xl"
        />
        <div className="container-page relative">
          <Reveal>
            <SectionHeading
              eyebrow="Customer reviews"
              title="What customers in Portlaoise say"
              body="Genuine reviews published by KS Plumbing Services, reproduced word for word."
              tone="dark"
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:mt-14 lg:grid-cols-3">
            <Reveal className="lg:col-span-3">
              <div className="rounded-xl bg-white/[0.06] p-2 ring-1 ring-white/10">
                <div className="rounded-lg bg-navy-900/60 p-2">
                  <TestimonialCard testimonial={featured} featured tone="dark" />
                </div>
              </div>
            </Reveal>

            {moreReviews.slice(0, 3).map((testimonial, index) => (
              <Reveal key={testimonial.author} delay={index * 90}>
                <TestimonialCard testimonial={testimonial} tone="dark" />
              </Reveal>
            ))}
          </div>

          <div className="mt-10">
            <CTAButton href="/reviews" variant="onDark">
              Read all reviews
              <ArrowIcon className="size-4" />
            </CTAButton>
          </div>
        </div>
      </section>

      <LocalArea />

      {/* ---------------------------------------------------------------- */}
      <section className="section">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Questions"
                  title="Frequently asked"
                  body="Straight answers about the work KS Plumbing Services carries out."
                />
                <p className="mt-6 text-[0.9375rem] text-mute">
                  Not covered here?{" "}
                  <Link
                    href="/contact"
                    className="font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700"
                  >
                    Send an enquiry
                  </Link>{" "}
                  or call {site.phoneDisplay}.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <Reveal delay={120}>
                <FAQ />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <EmergencyCTA />
      <JsonLd data={faqSchema} />
    </>
  );
}
