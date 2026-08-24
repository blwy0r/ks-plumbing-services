import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { QuoteMarkIcon } from "@/components/icons";
import { site, testimonials } from "@/data/site";

/**
 * Trust section.
 *
 * Every point below is a restatement of something the business already says
 * about itself, or something its own published reviews say about it. There are
 * no credentials, accreditations, years-in-business or satisfaction figures
 * here, because none of those are published.
 */
const reasons = [
  {
    title: "Local to Portlaoise",
    body: `${site.name} is based in ${site.locality}, ${site.county} — and the recent work shown on this site was carried out here in the town.`,
  },
  {
    title: "Plumbing and heating, one number",
    body: "General plumbing, heating systems and emergency repairs all come back to the same phone number, so there is no juggling trades.",
  },
  {
    title: "Craftsmanship and reliability",
    body: "The recent work gallery is described by the business as showing its commitment to quality craftsmanship and reliability. The photographs are its own jobs.",
  },
  {
    title: "Fair rates, explained plainly",
    body: "Efficient solutions, fair rates, and expert care for every property project — the promise the business makes, in its own words.",
  },
];

/** Anton Z.'s review, published on the business's own website. */
const repeatCustomer = testimonials.find((review) => review.author === "Anton Z.")!;

export function WhyChoose() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow={`Why ${site.name}`}
                title="A straightforward local plumber"
                body="What you can reasonably expect, based on what the business says and what its customers have written."
              />
            </Reveal>

            <Reveal delay={120}>
              <figure className="mt-10 rounded-xl bg-navy-950 p-7 md:p-8">
                <QuoteMarkIcon className="h-5 w-auto text-brand-500" />
                <blockquote className="mt-5 font-display text-lg font-semibold leading-[1.5] text-white md:text-xl">
                  <p>{repeatCustomer.quote}</p>
                </blockquote>
                <figcaption className="mt-5 text-sm text-slate-400">
                  {repeatCustomer.author} — {repeatCustomer.location}
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-2">
              {reasons.map((reason, index) => (
                <Reveal as="li" key={reason.title} delay={index * 80}>
                  <div className="h-full bg-white p-7 md:p-8">
                    <span
                      aria-hidden
                      className="block font-display text-sm font-bold tracking-[0.14em] text-brand-600"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 text-lg md:text-xl">{reason.title}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-mute">
                      {reason.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
