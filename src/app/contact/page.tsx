import type { Metadata } from "next";
import Link from "next/link";

import { ContactForm } from "@/components/ContactForm";
import { FAQ } from "@/components/FAQ";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { PhoneIcon, PinIcon } from "@/components/icons";
import { faqs, site } from "@/data/site";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact — Plumber in Portlaoise",
  description:
    "Contact KS Plumbing Services in Portlaoise, Co. Laois. Call 087 690 3590 or send an enquiry about plumbing, heating or emergency repairs.",
  alternates: { canonical: "/contact" },
};

/** Only the contact FAQs belong on this page. */
const contactFaqs = faqs.filter((faq) =>
  ["Which area do you cover?", "How do I get in touch with KS Plumbing Services?"].includes(
    faq.question,
  ),
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with KS Plumbing Services"
        body={
          <p>
            The fastest way to get help is a phone call. If it is not urgent,
            send an enquiry and describe the work.
          </p>
        }
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="section">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* ---- Details -------------------------------------------- */}
            <div className="lg:col-span-5">
              <Reveal>
                <a
                  href={site.phoneHref}
                  className="group block rounded-xl bg-navy-950 p-7 transition hover:bg-navy-900 md:p-8"
                >
                  <span className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-brand-500">
                    <PhoneIcon className="size-4" />
                    Call
                  </span>
                  <span className="mt-4 block font-display text-3xl font-bold tracking-[-0.02em] text-white md:text-4xl">
                    {site.phoneDisplay}
                  </span>
                  <span className="mt-3 block text-[0.9375rem] text-slate-400">
                    Tap to call on a phone, or dial from anywhere.
                  </span>
                </a>
              </Reveal>

              <Reveal delay={100}>
                <div className="mt-6 rounded-xl border border-line bg-white p-7 md:p-8">
                  <h2 className="flex items-center gap-2.5 font-display text-sm font-semibold uppercase tracking-[0.14em] text-navy-950">
                    <PinIcon className="size-5 text-brand-600" />
                    Where we are
                  </h2>
                  <address className="mt-5 not-italic leading-relaxed text-mute">
                    <span className="block text-lg font-semibold text-navy-950">
                      {site.name}
                    </span>
                    <span className="mt-1 block">
                      {site.locality}, {site.county}
                    </span>
                    <span className="block">{site.country}</span>
                  </address>
                  <p className="mt-6 border-t border-line pt-5 text-[0.9375rem] leading-relaxed text-mute">
                    {site.tagline}.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={160}>
                <div className="mt-6 rounded-xl border border-line bg-warm p-7">
                  <h2 className="font-display text-base font-semibold text-navy-950">
                    Before you send an enquiry
                  </h2>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-mute">
                    If water is escaping and you cannot stop it, ring{" "}
                    {site.phoneDisplay} rather than filling in the form — a call
                    reaches the business directly.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* ---- Form ------------------------------------------------ */}
            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-warm section">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow">Questions</p>
                <h2 className="mt-4 text-3xl leading-[1.12] sm:text-4xl">
                  Getting in touch
                </h2>
                <p className="mt-5 leading-relaxed text-mute">
                  More answers are on the{" "}
                  <Link
                    href="/#services"
                    className="font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700"
                  >
                    homepage FAQ
                  </Link>
                  .
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal delay={120}>
                <FAQ items={contactFaqs} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
    </>
  );
}
