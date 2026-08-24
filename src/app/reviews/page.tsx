import type { Metadata } from "next";

import { CallButton, CTAButton } from "@/components/CTAButton";
import { EmergencyCTA } from "@/components/EmergencyCTA";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { TestimonialCard } from "@/components/TestimonialCard";
import { ArrowIcon } from "@/components/icons";
import { site, testimonials } from "@/data/site";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Reviews from customers of KS Plumbing Services in Portlaoise, Co. Laois, reproduced word for word.",
  alternates: { canonical: "/reviews" },
};

/**
 * Reviews page.
 *
 * Every review here is published on the business's own website and is
 * reproduced exactly, including the original spelling. No star ratings, review
 * counts or averages appear, because the business publishes none.
 */
const [featured, ...rest] = testimonials;

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="What customers say about KS Plumbing Services"
        body={
          <p>
            Reviews left by customers in {site.locality} and {site.county},
            shown here word for word.
          </p>
        }
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Reviews" }]}
      />

      <section className="section">
        <div className="container-page">
          <Reveal>
            <figure className="relative overflow-hidden rounded-xl bg-navy-950 p-8 md:p-14">
              <div
                aria-hidden
                className="absolute -right-20 -top-20 size-80 rounded-full bg-brand-600/20 blur-3xl"
              />
              <div className="relative">
                <p className="eyebrow eyebrow-light">Featured review</p>
                <blockquote className="mt-6 max-w-4xl font-display text-2xl font-semibold leading-[1.4] tracking-[-0.02em] text-white md:text-[2rem]">
                  <p>{featured.quote}</p>
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/12 pt-6">
                  <span className="font-semibold text-white">
                    {featured.author}
                  </span>
                  <span aria-hidden className="text-slate-600">
                    •
                  </span>
                  <span className="text-slate-400">{featured.location}</span>
                </figcaption>
              </div>
            </figure>
          </Reveal>

          <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((testimonial, index) => (
              <Reveal as="li" key={testimonial.author} delay={index * 80}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </ul>

          <Reveal>
            <p className="mt-12 max-w-3xl border-t border-line pt-8 text-[0.9375rem] leading-relaxed text-mute">
              These are the reviews {site.name} publishes. They are shown in
              full and unedited — no ratings or totals have been added, because
              none were given.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-warm section">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl leading-snug sm:text-3xl">
                  Had work done by {site.name}?
                </h2>
                <p className="mt-4 leading-relaxed text-mute">
                  Reviews are left directly with the business — get in touch on{" "}
                  {site.phoneDisplay}.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <CallButton />
                <CTAButton href="/contact" variant="secondary">
                  Send an enquiry
                  <ArrowIcon className="size-4" />
                </CTAButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <EmergencyCTA />

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />
    </>
  );
}
