import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const defaults: IconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
};

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="M6.6 3.5h-2A1.6 1.6 0 0 0 3 5.2C3 13.4 10.6 21 18.8 21a1.6 1.6 0 0 0 1.7-1.6v-2a1.2 1.2 0 0 0-.9-1.2l-3-.8a1.2 1.2 0 0 0-1.2.4l-1 1.2a13.4 13.4 0 0 1-5.4-5.4l1.2-1a1.2 1.2 0 0 0 .4-1.2l-.8-3a1.2 1.2 0 0 0-1.2-.9Z" />
    </svg>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="M4 12h15m0 0-6-6m6 6-6 6" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...defaults} strokeWidth={2} {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

/** General plumbing — a tap. */
export function TapIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="M4 20h16" />
      <path d="M9 20v-3a3 3 0 0 1 3-3h6" />
      <path d="M12 14V8" />
      <path d="M9 8h6" />
      <path d="M12 8V5a2 2 0 0 1 2-2h1" />
      <path d="M18 11.5v5" />
    </svg>
  );
}

/** Heating — a radiator. */
export function RadiatorIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <rect x="4" y="5" width="16" height="13" rx="2" />
      <path d="M8.5 5v13M12 5v13M15.5 5v13" />
      <path d="M6 18v2M18 18v2" />
    </svg>
  );
}

/** Emergency — a droplet with an alert. */
export function DropAlertIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="M12 3.2s5.5 5.9 5.5 9.6a5.5 5.5 0 0 1-11 0C6.5 9.1 12 3.2 12 3.2Z" />
      <path d="M12 9.6v3.1" />
      <path d="M12 15.6h.01" />
    </svg>
  );
}

export function ChevronIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...defaults} strokeWidth={1.8} {...props}>
      <path d="M6 6 18 18M18 6 6 18" />
    </svg>
  );
}

export function QuoteMarkIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 32 24"
      fill="currentColor"
      aria-hidden
      focusable="false"
      {...props}
    >
      <path d="M0 24V13.4C0 6.6 3.9 1.7 11.2 0l1.4 3.5C8.4 5 6.2 7.4 6.1 10.6H12V24H0Zm19 0V13.4C19 6.6 22.9 1.7 30.2 0l1.4 3.5c-4.2 1.5-6.4 3.9-6.5 7.1H31V24H19Z" />
    </svg>
  );
}
