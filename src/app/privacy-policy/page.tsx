import type { Metadata } from "next";

import { PageHero } from "@/components/PageHero";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How KS Plumbing Services handles the personal details you provide when you make an enquiry.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

/**
 * Privacy policy.
 *
 * Rewritten for clarity from the policy already published by the business at
 * /Privacy-Policy — same substance, same GDPR rights, same retention basis.
 * Nothing has been added: in particular no email address or postal address
 * appears, because the business publishes neither.
 */
export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        body={<p>Last updated 4 June 2026.</p>}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="section">
        <div className="container-page">
          <div className="max-w-3xl space-y-10">
            <Block title="Who is responsible for your data">
              <p>
                {site.name}, {site.locality}, {site.county}, is the data
                controller for the personal details you provide through this
                website or by telephone.
              </p>
            </Block>

            <Block title="What is collected">
              <p>
                Contact details, service history, and information about the
                plumbing or heating work you need. Where payment is taken, it is
                processed through third parties.
              </p>
            </Block>

            <Block title="How it is used">
              <p>
                Your details are used to respond to your enquiry, provide
                quotes, carry out repairs and installations, raise invoices, and
                provide customer support. Marketing messages are sent only with
                your consent.
              </p>
              <p>
                Providing your data is voluntary, but it is necessary in order
                for {site.name} to contact you about your enquiry.
              </p>
            </Block>

            <Block title="Who it is shared with">
              <p>
                Information is shared with hosting partners, payment processors
                and communication tools only when that is essential to provide
                the service.
              </p>
            </Block>

            <Block title="How long it is kept">
              <p>
                Data is kept only as long as necessary to provide these services
                and to meet legal and tax obligations in Ireland.
              </p>
            </Block>

            <Block title="Your rights">
              <p>
                Under the GDPR you have the right to access, correct or delete
                your data, to restrict or object to processing, and to data
                portability. You may also lodge a complaint with a supervisory
                authority.
              </p>
              <p>
                To make a request, call {site.name} on{" "}
                <a
                  href={site.phoneHref}
                  className="font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700"
                >
                  {site.phoneDisplay}
                </a>
                .
              </p>
            </Block>

            <Block title="Note">
              <p>
                This policy is provided for information purposes and is not
                legal advice.
              </p>
            </Block>
          </div>
        </div>
      </section>
    </>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-xl md:text-2xl">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-mute">{children}</div>
    </div>
  );
}
