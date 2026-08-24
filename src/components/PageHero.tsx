import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Compact hero used at the top of the inner pages, with a breadcrumb so
 * visitors always know where they are.
 */
export function PageHero({
  eyebrow,
  title,
  body,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: string;
  body?: ReactNode;
  breadcrumb: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-navy-800/40 bg-navy-950">
      <div
        aria-hidden
        className="absolute -right-32 -top-40 size-[32rem] rounded-full bg-brand-600/14 blur-3xl"
      />

      <div className="container-page relative py-14 md:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
            {breadcrumb.map((crumb, index) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {index > 0 ? <span aria-hidden className="text-slate-600">/</span> : null}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-slate-300" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <p className="eyebrow eyebrow-light mt-8">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-[2.25rem] leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h1>
        {body ? (
          <div className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            {body}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
