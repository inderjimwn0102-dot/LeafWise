import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import InfoPage, { InfoSection } from "@/components/InfoPage";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Legal & Responsible Use · Leafwise",
  description:
    "Leafwise terms, responsible-use guidance, and links to the privacy and accessibility pages.",
};

const legalLinks = [
  {
    title: "Responsible Use",
    body: "What a Leafwise estimate can and cannot tell you, and the limits of the underlying dataset.",
    href: "/responsible-use",
  },
  {
    title: "Terms of Use",
    body: "The rules for using Leafwise: educational service, your responsibilities, and liability limits.",
    href: "/terms-of-use",
  },
  {
    title: "Privacy Policy",
    body: "What Leafwise collects, how photos and results are used, and your controls.",
    href: "/privacy-policy",
  },
  {
    title: "Accessibility",
    body: "Our WCAG commitment, current features, known limitations, and how to report barriers.",
    href: "/accessibility",
  },
  {
    title: "Supported Plants & Conditions",
    body: "The full 38-class coverage list, served from the same labels file that trained the model.",
    href: "/supported-plants",
  },
];

export default function LegalPage() {
  return (
    <InfoPage
      tag="Legal"
      title="Legal & Responsible Use"
      intro="Leafwise gives AI estimates to support observation and learning. This page gathers the legal documents and the responsible-use guidance that go with them. Last updated 10 December 2026."
    >
      <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2">
        {legalLinks.map((link, index) => (
          <Reveal key={link.href} delay={index * 80} className="h-full">
            <Link
              href={link.href}
              className="app-card app-lift group flex h-full flex-col gap-2 p-5 sm:p-6"
            >
              <span className="flex items-center justify-between gap-4">
                <span className="text-[18px] font-bold leading-snug text-inkstrong">
                  {link.title}
                </span>
                <LuArrowUpRight
                  aria-hidden="true"
                  size={18}
                  className="shrink-0 text-muted transition-colors duration-200 group-hover:text-cta"
                />
              </span>
              <span className="text-[14px] leading-6 text-muted">
                {link.body}
              </span>
            </Link>
          </Reveal>
        ))}
      </div>

      <InfoSection title="Responsible use, in short" delay={60}>
        <p>
          A Leafwise result is a <strong className="text-ink">confidence estimate, not a diagnosis</strong> and
          never a treatment instruction. Symptoms can look alike, and real
          field photos differ from the controlled-background dataset the model
          was trained on.
        </p>
        <p>
          Before acting on a result, confirm it with direct observation and,
          where it matters, a qualified agricultural professional or local
          extension service. Treat Leafwise as a second pair of eyes — a
          starting point for a better question, not a replacement for local
          expertise.
        </p>
      </InfoSection>

      <InfoSection title="Coverage is not accuracy" delay={60}>
        <p>
          Listing a class as “supported” describes the model’s class list, not
          how accurately it will recognise that condition in your photos. See{" "}
          <a href="/supported-plants">Supported plants &amp; conditions</a> for
          the full coverage list and its limitations.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
