import { CheckIcon } from "@/components/icons";
import { trustPoints } from "@/data/site";

/**
 * Quiet reassurance directly under the hero.
 *
 * Each item restates something the business already publishes about itself.
 * There are no counts, percentages, credentials or guarantees here, because
 * none are published.
 */
export function TrustStrip() {
  return (
    <section aria-label="What KS Plumbing Services covers" className="border-b border-line bg-warm">
      <div className="container-page">
        <ul className="grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
          {trustPoints.map((point, index) => (
            <li
              key={point.label}
              className={`flex items-start gap-3 py-5 md:justify-center md:py-7 ${
                index % 2 === 0 ? "pr-4 md:px-6" : "pl-1 md:px-6"
              } ${index < 2 ? "border-b border-line md:border-b-0" : ""}`}
            >
              <CheckIcon className="mt-0.5 size-[1.125rem] shrink-0 text-brand-600" />
              <span>
                <span className="block text-[0.9375rem] font-semibold leading-snug text-navy-950">
                  {point.label}
                </span>
                <span className="mt-0.5 block text-sm text-mute">
                  {point.detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
