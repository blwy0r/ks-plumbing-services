import { QuoteMarkIcon } from "@/components/icons";
import type { Testimonial } from "@/data/site";

/**
 * Genuine testimonials from the business's own website.
 *
 * The wording is reproduced exactly, including the original spelling, and no
 * star rating is shown because the published reviews do not carry one.
 */
export function TestimonialCard({
  testimonial,
  featured = false,
  tone = "light",
}: {
  testimonial: Testimonial;
  featured?: boolean;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <figure
      className={`flex h-full flex-col rounded-xl p-7 md:p-8 ${
        dark
          ? "bg-white/[0.06] ring-1 ring-white/12"
          : "border border-line bg-white shadow-card"
      }`}
    >
      <QuoteMarkIcon
        className={`h-5 w-auto ${dark ? "text-brand-500" : "text-brand-100"}`}
      />

      <blockquote
        className={`mt-5 flex-1 leading-relaxed ${
          featured
            ? "font-display text-xl font-semibold tracking-[-0.015em] md:text-2xl md:leading-[1.45]"
            : "text-[0.9375rem] md:text-base"
        } ${dark ? "text-slate-100" : "text-navy-900"}`}
      >
        <p>{testimonial.quote}</p>
      </blockquote>

      <figcaption
        className={`mt-6 border-t pt-5 ${dark ? "border-white/12" : "border-line"}`}
      >
        <span
          className={`block text-[0.9375rem] font-semibold ${
            dark ? "text-white" : "text-navy-950"
          }`}
        >
          {testimonial.author}
        </span>
        <span className={`mt-0.5 block text-sm ${dark ? "text-slate-400" : "text-mute"}`}>
          {testimonial.location}
        </span>
      </figcaption>
    </figure>
  );
}
