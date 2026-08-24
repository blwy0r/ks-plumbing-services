import { CallButton } from "@/components/CTAButton";
import { Reveal } from "@/components/Reveal";
import { PinIcon } from "@/components/icons";
import { installAndRepairItems, site } from "@/data/site";

/**
 * Local section.
 *
 * States only what is verifiable: the business is based in Portlaoise, Co.
 * Laois, and the work it shows was carried out there. No surrounding towns are
 * claimed, and no coverage radius is invented — anyone outside is invited to
 * ring and ask.
 */
export function LocalArea() {
  return (
    <section className="section bg-warm">
      <div className="container-page">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Local area</p>
            {/* Balancing leaves a stranded "&" on the first line here. */}
            <h2 className="mt-4 text-3xl leading-[1.12] text-pretty sm:text-4xl md:text-[2.75rem]">
              Plumbing &amp; heating services in {site.locality}, {site.county}
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-mute">
              <p>
                {site.name} is a plumbing and heating business based in{" "}
                {site.locality}, {site.county}. The jobs in the work gallery —
                a boiler replacement, new bathroom pipework, a radiator upgrade,
                a heating system service and a kitchen tap and sink install —
                were all carried out here in the town.
              </p>
              <p>
                If you are outside {site.locality} and want to know whether your
                address can be covered, the quickest answer is a phone call.
              </p>
            </div>

            <div className="mt-8">
              <CallButton size="lg" />
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="rounded-xl border border-line bg-white p-7 md:p-9">
              <p className="flex items-center gap-2.5 font-display text-sm font-semibold uppercase tracking-[0.14em] text-navy-950">
                <PinIcon className="size-5 text-brand-600" />
                Installed &amp; repaired
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-mute">
                The items {site.name} lists for installation and repair:
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-line">
                {installAndRepairItems.map((item) => (
                  <li
                    key={item}
                    className="bg-white px-4 py-4 text-[0.9375rem] font-medium text-navy-900"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-mute">
                Something not on the list? Call {site.phoneDisplay} and describe
                the job.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
