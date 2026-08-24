import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

/**
 * Three honest steps. No response times, no appointment windows and no
 * promises about scheduling — the business publishes none of those.
 */
const steps = [
  {
    number: "1",
    title: "Get in touch",
    body: `Call ${site.phoneDisplay} or send an enquiry through the form on this site.`,
  },
  {
    number: "2",
    title: "Describe the work",
    body: "Explain the problem or the job you need doing — a leak, a radiator, a boiler, or new pipework.",
  },
  {
    number: "3",
    title: "Arrange the job",
    body: `What happens next, and when, is arranged directly with ${site.name}.`,
  },
];

export function HowItWorks() {
  return (
    <section className="section bg-warm">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Three steps, no run-around"
            body="Getting a plumber out should be simple."
          />
        </Reveal>

        <ol className="mt-12 grid gap-6 md:mt-14 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.number} delay={index * 90}>
              <div className="relative h-full rounded-xl border border-line bg-white p-7 md:p-8">
                <span
                  aria-hidden
                  className="inline-flex size-11 items-center justify-center rounded-lg bg-navy-950 font-display text-lg font-bold text-white"
                >
                  {step.number}
                </span>
                <h3 className="mt-6 text-xl">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-mute">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
