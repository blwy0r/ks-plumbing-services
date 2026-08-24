import { ChevronIcon } from "@/components/icons";
import { faqs } from "@/data/site";

/**
 * Accordion built on <details>/<summary>, so it is keyboard operable, works
 * without JavaScript and is announced correctly by screen readers.
 *
 * Every answer is drawn from the services the business actually lists.
 */
export function FAQ({ items = faqs }: { items?: readonly { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold text-navy-950 transition-colors hover:text-brand-600 [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronIcon className="size-5 shrink-0 text-brand-600 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <div className="pb-6 pr-8">
            <p className="leading-relaxed text-mute">{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
