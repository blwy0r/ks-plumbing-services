import { CallButton, CTAButton } from "@/components/CTAButton";
import { ArrowIcon } from "@/components/icons";
import { site } from "@/data/site";

/**
 * Closing call to action.
 *
 * Deliberately promises nothing beyond a conversation: no response time, no
 * free quote, no availability window — none of which the business publishes.
 */
export function EmergencyCTA({
  title = "Need plumbing or heating help?",
  body = `Get in touch with ${site.name} to discuss what you need.`,
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      <div
        aria-hidden
        className="absolute -right-24 -top-24 size-[28rem] rounded-full bg-brand-600/18 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 left-1/4 size-[22rem] rounded-full bg-brand-500/10 blur-3xl"
      />

      <div className="container-page relative section">
        <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl leading-[1.12] text-white sm:text-4xl md:text-[2.75rem]">
              {title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">{body}</p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col lg:items-stretch">
            <CallButton size="lg" />
            <CTAButton href="/contact" variant="onDark" size="lg">
              Send an enquiry
              <ArrowIcon className="size-[1.15em]" />
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
