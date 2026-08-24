/**
 * ============================================================================
 * VERIFIED BUSINESS DATA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 *
 * Every fact in this file was taken from the live KS Plumbing Services website
 * (https://www.ksplumbingservices.com/) on 23 August 2026. Nothing here is
 * inferred, assumed or invented.
 *
 * SOURCES USED
 *   [HERO]     Homepage hero heading + subheading
 *   [SERVICES] Homepage "OUR SERVICES" section (verbatim descriptions)
 *   [OG]       <meta property="og:description"> on the homepage
 *   [WORK]     Homepage "Recent Work in Portlaoise, Co. Laois" gallery
 *   [REVIEWS]  Homepage "VOICES OF CUSTOMERS" + "LOCAL REVIEWS" sections
 *   [FORM]     Homepage enquiry form fields + data-privacy notice
 *   [FOOTER]   Homepage footer
 *   [SCHEMA]   LocalBusiness JSON-LD embedded in the homepage
 *   [PRIVACY]  /Privacy-Policy page
 *
 * DELIBERATELY ABSENT — the existing website publishes none of the following,
 * so this site must never state them:
 *   email address · opening hours · years trading · certifications, RGI or
 *   trade-body membership · insurance · number of staff · customer counts ·
 *   response times · 24/7 or same-day availability · guarantees or warranties ·
 *   prices or free-quote offers · social media profiles · street address ·
 *   a WhatsApp number · any service area beyond Portlaoise, Co. Laois.
 * ============================================================================
 */

export const site = {
  /** [FOOTER] [SCHEMA] */
  name: "KS Plumbing Services",
  /** [SCHEMA] addressLocality + addressRegion */
  locality: "Portlaoise",
  county: "Co. Laois",
  country: "Ireland",
  /** [HERO] [FOOTER] displayed exactly like this on the existing site */
  phoneDisplay: "087 690 3590",
  /** [SCHEMA] telephone: "+353 87 690 3590" */
  phoneE164: "+353876903590",
  phoneHref: "tel:+353876903590",
  /** [FOOTER] */
  tagline: "Plumbing & Heating in Portlaoise, Co. Laois",
  /** [OG] og:description, verbatim */
  metaDescription:
    "Professional plumbing services: installation & repair of toilets, taps, valves, sinks, radiators, and hot water cylinders.",
  url: "https://www.ksplumbingservices.com",
} as const;

/** [SERVICES] The three service categories, exactly as published. */
export type Service = {
  slug: string;
  title: string;
  /** Verbatim description from the existing website. */
  description: string;
  /** Individual items, split out of the verbatim description above. */
  items: string[];
  image: { src: string; alt: string; width: number; height: number };
};

export const services: Service[] = [
  {
    slug: "general-plumbing",
    title: "General Plumbing",
    description:
      "Expert plumbing repairs and maintenance. Leak detection with swift repair. Tap and toilet fixes. Complete pipe installation. Water pressure tuning. Full bathroom plumbing.",
    items: [
      "Plumbing repairs and maintenance",
      "Leak detection with swift repair",
      "Tap and toilet fixes",
      "Complete pipe installation",
      "Water pressure tuning",
      "Full bathroom plumbing",
    ],
    image: {
      src: "/images/bathroom-pipework.jpg",
      alt: "Wall-hung basin unit with mixer tap, LED mirror and towel radiator, from a KS Plumbing Services bathroom pipework job",
      width: 1050,
      height: 1400,
    },
  },
  {
    slug: "heating-systems",
    title: "Heating Systems",
    description:
      "Full oil boiler setup and maintenance. Central heating systems. Radiator upgrades and power flushing for better efficiency.",
    items: [
      "Full oil boiler setup and maintenance",
      "Central heating systems",
      "Radiator upgrades",
      "Power flushing for better efficiency",
    ],
    image: {
      src: "/images/installation-new-devices.jpg",
      alt: "External oil boiler installed against a garden fence with flue guard and pipework, by KS Plumbing Services",
      width: 1400,
      height: 1050,
    },
  },
  {
    slug: "emergency-repairs",
    title: "Emergency Repairs",
    description:
      "Plumbing crises strike without warning. We provide fast, reliable emergency assistance to resolve critical issues immediately and protect your home from further water damage and stress.",
    items: [
      "Fast, reliable emergency assistance",
      "Critical issues resolved immediately",
      "Protection from further water damage",
    ],
    image: {
      src: "/images/heating-system-service.jpg",
      alt: "Thermal camera image of a radiator reading 46.4 degrees Celsius during a KS Plumbing Services heating system check",
      width: 1400,
      height: 1050,
    },
  },
];

/**
 * [OG] The og:description lists the specific items the business installs and
 * repairs. Kept verbatim as a list so it can be presented without embellishment.
 */
export const installAndRepairItems = [
  "Toilets",
  "Taps",
  "Valves",
  "Sinks",
  "Radiators",
  "Hot water cylinders",
] as const;

/** [WORK] Gallery titles, captions and photographs, exactly as published. */
export type ProjectCategory =
  | "Boiler & Heating"
  | "Bathroom"
  | "Kitchen"
  | "Radiators";

export type Project = {
  id: string;
  /** Number shown against the item in the existing gallery. */
  index: string;
  /** Verbatim gallery title. */
  title: string;
  /** Verbatim gallery caption. Empty where the existing site shows none. */
  caption: string;
  category: ProjectCategory;
  image: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    id: "boiler-replacement",
    index: "01",
    title: "Boiler replacement",
    caption: "Efficient heating solutions.",
    category: "Boiler & Heating",
    image: {
      src: "/images/boiler-replacement.jpg",
      alt: "Hot water cylinder and heating control unit with copper pipework in an airing cupboard",
      width: 1050,
      height: 1400,
    },
  },
  {
    id: "new-bathroom-pipework",
    index: "02",
    title: "New bathroom pipework",
    caption: "Modern plumbing design.",
    category: "Bathroom",
    image: {
      src: "/images/bathroom-pipework.jpg",
      alt: "Wall-hung vanity unit with basin, black mixer tap, LED mirror and black towel radiator",
      width: 1050,
      height: 1400,
    },
  },
  {
    id: "installation-of-new-devices",
    index: "03",
    title: "Installation of new devices",
    caption: "Reliable property care.",
    category: "Boiler & Heating",
    image: {
      src: "/images/installation-new-devices.jpg",
      alt: "External oil boiler unit installed beside a house wall with flue guard and connecting pipework",
      width: 1400,
      height: 1050,
    },
  },
  {
    id: "heating-system-service",
    index: "04",
    title: "Heating system service",
    caption: "Swift emergency resolution.",
    category: "Boiler & Heating",
    image: {
      src: "/images/heating-system-service.jpg",
      alt: "Thermal imaging photograph of a radiator showing a surface temperature of 46.4 degrees Celsius",
      width: 1400,
      height: 1050,
    },
  },
  {
    id: "radiator-upgrade",
    index: "05",
    title: "Radiator upgrade",
    caption: "",
    category: "Radiators",
    image: {
      src: "/images/radiator-upgrade.jpg",
      alt: "Tall white vertical designer radiator fitted to a wall with chrome valves",
      width: 1050,
      height: 1400,
    },
  },
  {
    id: "kitchen-tap-and-sink-install",
    index: "06",
    title: "Kitchen tap and sink install",
    caption: "Full system installations.",
    category: "Kitchen",
    image: {
      src: "/images/kitchen-tap-sink.jpg",
      alt: "Chrome pull-down spring kitchen tap fitted over a black composite sink at a window",
      width: 1050,
      height: 1400,
    },
  },
];

export const projectCategories = [
  "All work",
  "Boiler & Heating",
  "Bathroom",
  "Kitchen",
  "Radiators",
] as const;

/** [WORK] Section heading and intro from the existing website, verbatim. */
export const workIntro = {
  heading: "Recent Work in Portlaoise, Co. Laois",
  body: "Explore our recent portfolio of completed plumbing and heating projects, showcasing our commitment to quality craftsmanship and reliability.",
} as const;

/**
 * [REVIEWS] Genuine customer testimonials published on the existing website.
 * Text is reproduced exactly, including the original spelling.
 */
export type Testimonial = {
  quote: string;
  author: string;
  location: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "If you want the job done right the first time around Kris is the man to go to. Absolute gent. Done good few jobs for us over the years. Highly recommend.",
    author: "Anton Z.",
    location: "Portlaoise, Co. Laois",
  },
  {
    quote:
      "Excellent plumber! Professional, punctual, and very reliable. The job was done quickly and perfectly. Highly recommended!",
    author: "Dariusz L.",
    location: "Portlaoise",
  },
  {
    quote:
      "Very professional and friendly service, the plumber is very knowledgeable and gave me some great advice. I have no hesitation recommending others to use this excellent plumbing company.",
    author: "Marcin S.",
    location: "Portlaoise, Co. Laois",
  },
  {
    quote:
      "Wouolld highly recommend Kris. He came on time and got the job done. He was very professional and friendly and took the time to explain things clearly to us",
    author: "Louise K.",
    location: "Portlaoise, Co. Laois",
  },
  {
    quote:
      "Had a great experience with Kris! Very professional, showed up on time, and sorted the plumbing issue quickly with no hassle. Everything works perfectly now. Highly recommend if you need reliable work done!",
    author: "Peter H.",
    location: "Portlaoise, Co. Laois",
  },
  {
    quote: "Very good , reliable plumber",
    author: "Maryborough Tiling Professionals",
    location: "Portlaoise, Co. Laois",
  },
];

/**
 * [HERO] The existing site's own promise, reused verbatim.
 */
export const heroPromise =
  "Efficient solutions, fair rates, and expert care for every property project.";

/**
 * Trust strip. Each point restates something the existing website already says
 * — no statistics, no credentials, no guarantees.
 */
export const trustPoints = [
  { label: "Based in Portlaoise", detail: "Co. Laois", source: "[SCHEMA]" },
  { label: "Plumbing & heating", detail: "Both trades covered", source: "[FOOTER]" },
  { label: "Emergency repairs", detail: "Fast, reliable assistance", source: "[SERVICES]" },
  { label: "Fair rates", detail: "Efficient solutions", source: "[HERO]" },
] as const;

/**
 * FAQ — every answer is drawn straight from the published service descriptions.
 * No question introduces a service the business has not listed.
 */
export const faqs = [
  {
    question: "What plumbing services do you provide?",
    answer:
      "General plumbing repairs and maintenance, leak detection with swift repair, tap and toilet fixes, complete pipe installation, water pressure tuning and full bathroom plumbing. KS Plumbing Services also installs and repairs toilets, taps, valves, sinks, radiators and hot water cylinders.",
  },
  {
    question: "Do you provide emergency plumbing repairs?",
    answer:
      "Yes. Plumbing crises strike without warning, so KS Plumbing Services provides fast, reliable emergency assistance to resolve critical issues immediately and protect your home from further water damage and stress. Call 087 690 3590 to explain what has happened.",
  },
  {
    question: "Do you work on heating systems?",
    answer:
      "Yes. Heating work covers full oil boiler setup and maintenance, central heating systems, radiator upgrades, and power flushing for better efficiency.",
  },
  {
    question: "Do you work with radiators?",
    answer:
      "Yes. Radiator upgrades are part of the heating work carried out, along with power flushing for better efficiency. Radiator installation and repair are also listed among the services provided.",
  },
  {
    question: "Do you provide boiler-related services?",
    answer:
      "Yes. Full oil boiler setup and maintenance is one of the listed heating services, and recent work includes a boiler replacement and the installation of new devices.",
  },
  {
    question: "Can I contact you about bathroom plumbing?",
    answer:
      "Yes. Full bathroom plumbing is part of the general plumbing work provided, and recent projects include new bathroom pipework.",
  },
  {
    question: "Which area do you cover?",
    answer:
      "KS Plumbing Services is based in Portlaoise, Co. Laois, and the recent work shown on this site was carried out in Portlaoise, Co. Laois. If you are not sure whether your address is covered, call 087 690 3590 and ask.",
  },
  {
    question: "How do I get in touch with KS Plumbing Services?",
    answer:
      "Call 087 690 3590, or send an enquiry through the contact form on this site with a few details about the work you need. Your details are used only to respond to your enquiry.",
  },
] as const;

/** [FORM] Data-privacy notice shown under the existing enquiry form, verbatim. */
export const formPrivacyNotice =
  "KS Plumbing Services is the data controller. We use the details you submit only to respond to your plumbing inquiry and provide quotes. Providing your data is voluntary but necessary for us to contact you. You can request access to, correction or deletion of your data at any time. For more details, please see our Privacy Policy.";

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/our-work", label: "Our Work" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
] as const;
