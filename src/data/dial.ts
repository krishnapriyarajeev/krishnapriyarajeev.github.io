/** Single source of truth for what each dial digit does. */
export type DialEntry = {
  digit: number;
  label: string;
  href: string | null;
  blurb: string;
};

export const DIAL_ENTRIES: DialEntry[] = [
  { digit: 1, label: "ABOUT", href: "/about/", blurb: "Who I am and what I focus on" },
  { digit: 2, label: "EXPERIENCE", href: "/experience/", blurb: "Roles, systems, outcomes" },
  { digit: 3, label: "PROJECTS", href: "/projects/", blurb: "Engineering case studies" },
  { digit: 4, label: "BACKGROUND", href: "/background/", blurb: "Education, certifications, talks" },
  { digit: 5, label: "CONTACT", href: "/contact/", blurb: "Email, LinkedIn, GitHub" },
  { digit: 6, label: "NOT IN SERVICE", href: null, blurb: "" },
  { digit: 7, label: "NOT IN SERVICE", href: null, blurb: "" },
  { digit: 8, label: "NOT IN SERVICE", href: null, blurb: "" },
  { digit: 9, label: "NOT IN SERVICE", href: null, blurb: "" },
  { digit: 0, label: "OPERATOR", href: null, blurb: "Directory of everything" },
];

export const DIAL_BY_DIGIT = new Map(DIAL_ENTRIES.map((e) => [e.digit, e]));

/** Digits that route somewhere, in dial order — used for the legend. */
export const ROUTED_ENTRIES = DIAL_ENTRIES.filter((e) => e.href !== null);
