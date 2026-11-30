import type { Metadata } from "next";
import { PageHeader } from "@/components/nav/PageHeader";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} — email, LinkedIn, GitHub.`,
};

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    note: "Best for roles and project enquiries",
  },
  {
    label: "LinkedIn",
    value: "in/krishnapriya-r-27may2001",
    href: profile.links.linkedin,
    note: "Professional background and updates",
  },
  {
    label: "GitHub",
    value: "@krishnapriyarajeev",
    href: profile.links.github,
    note: "Open source and experiments",
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
      <PageHeader
        digit={5}
        label="Contact"
        title="Get in touch"
        intro="Open to AI/ML engineering roles — computer vision, edge deployment, and agentic systems."
      />

      <ul className="mt-10 grid gap-3 sm:grid-cols-3">
        {channels.map((c) => {
          const external = !c.href.startsWith("mailto:");
          return (
            <li key={c.label}>
              <a
                href={c.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex h-full flex-col rounded-lg border border-cream/10 bg-ink-2/50 p-5 transition-colors hover:border-brass/40 hover:bg-ink-3"
              >
                <span className="label">{c.label}</span>
                <span className="mt-2 break-all font-mono text-sm text-cream transition-colors group-hover:text-brass">
                  {c.value}
                </span>
                <span className="mt-3 text-xs leading-relaxed text-cream-faint">{c.note}</span>
              </a>
            </li>
          );
        })}
      </ul>

      <section className="mt-12 rounded-lg border border-cream/10 bg-ink-2/40 p-6">
        <p className="label">Also</p>
        <p className="mt-3 text-[15px] leading-relaxed text-cream-dim">
          Based in {profile.location}. My resume is available as a{" "}
          <a href="/resume/" className="text-brass underline underline-offset-4 hover:no-underline">
            web page and a PDF
          </a>
          .
        </p>
      </section>
    </main>
  );
}
