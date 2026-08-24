import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  children?: ReactNode;
}) {
  const centred = align === "center";

  return (
    <div className={centred ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? (
        <p className={`eyebrow ${tone === "dark" ? "eyebrow-light" : ""} ${centred ? "justify-center" : ""}`}>
          {eyebrow}
        </p>
      ) : null}
      <Tag
        className={`mt-4 text-3xl leading-[1.12] sm:text-4xl md:text-[2.75rem] ${
          tone === "dark" ? "text-white" : ""
        }`}
      >
        {title}
      </Tag>
      {body ? (
        <p
          className={`mt-5 text-lg leading-relaxed ${
            tone === "dark" ? "text-slate-300" : "text-mute"
          }`}
        >
          {body}
        </p>
      ) : null}
      {children}
    </div>
  );
}
