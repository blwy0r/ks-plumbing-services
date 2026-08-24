import Link from "next/link";
import type { ComponentType, SVGProps } from "react";

import { ArrowIcon, CheckIcon, DropAlertIcon, RadiatorIcon, TapIcon } from "@/components/icons";
import type { Service } from "@/data/site";

const icons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  "general-plumbing": TapIcon,
  "heating-systems": RadiatorIcon,
  "emergency-repairs": DropAlertIcon,
};

/**
 * A service card shows only the work listed on the business's own website.
 * `service.items` is a split of the published description — nothing is added.
 */
export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.slug] ?? TapIcon;

  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-line bg-white p-7 transition duration-300 hover:border-brand-100 hover:shadow-card md:p-8">
      <span
        aria-hidden
        className="inline-flex size-12 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white"
      >
        <Icon className="size-6" />
      </span>

      <h3 className="mt-6 text-xl md:text-[1.375rem]">
        <Link href={`/services#${service.slug}`} className="before:absolute before:inset-0">
          {service.title}
        </Link>
      </h3>

      <p className="mt-3 text-[0.9375rem] leading-relaxed text-mute">
        {service.description}
      </p>

      <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
        {service.items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[0.9375rem] text-navy-800">
            <CheckIcon className="mt-[0.3rem] size-4 shrink-0 text-brand-600" />
            {item}
          </li>
        ))}
      </ul>

      <span className="mt-7 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-brand-600">
        More about {service.title.toLowerCase()}
        <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </article>
  );
}
