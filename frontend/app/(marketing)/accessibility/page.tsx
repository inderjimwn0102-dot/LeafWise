import type { Metadata } from "next";
import InfoPage, { InfoSection } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Accessibility · Leafwise",
  description:
    "How Leafwise is built for keyboard, screen-reader, motion, and contrast accessibility — and how to report a barrier.",
};

export default function AccessibilityPage() {
  return (
    <InfoPage
      tag="Accessibility"
      title="Accessibility Statement"
      intro="Leafwise aims to meet WCAG 2.2 AA. Plant health should be understandable to everyone who grows, so accessibility is part of how the site and app are built — not an add-on. Last updated 10 December 2026."
    >
      <InfoSection title="What we do">
        <p>
          <strong className="text-ink">Keyboard friendly.</strong> Interactive
          controls are real buttons and links with a visible focus outline, so
          every feature — scanning, filters, history, and settings — can be
          reached and operated by keyboard.
        </p>
        <p>
          <strong className="text-ink">Meaningful structure.</strong> Pages use
          landmarks, headings, and labels; controls announce their state (for
          example, expanded panels and the active filter); decorative artwork
          is hidden from assistive technology while content images carry text
          alternatives.
        </p>
        <p>
          <strong className="text-ink">Not colour alone.</strong> Scan results
          never rely on colour by themselves: healthy, needs-review, and
          uncertain states always pair their colour with a text label and a
          confidence value.
        </p>
        <p>
          <strong className="text-ink">Motion and contrast.</strong> Animations
          are disabled or reduced when your system requests reduced motion, and
          text/background pairs use tokens chosen for readable contrast in both
          light and dark modes. The layout is responsive down to phone widths,
          with comfortably sized touch targets.
        </p>
      </InfoSection>

      <InfoSection title="Known limitations" delay={60}>
        <p>
          Leaf photos are uploaded by you, so we cannot describe their contents
          for you automatically — results are provided as text labels and
          confidence values, but comparing fine leaf symptoms still requires
          sighted observation or local expertise. Some illustrated marketing
          artwork is decorative by design.
        </p>
        <p>
          Leafwise is an evolving educational project; parts of the experience
          may not yet fully meet the target above. We treat accessibility
          reports as bugs with priority.
        </p>
      </InfoSection>

      <InfoSection title="Report a barrier" delay={60}>
        <p>
          If something is hard or impossible to use with your assistive
          technology, please tell the Leafwise maintainers through the GitHub
          repository where this project is published. It helps to mention the
          page, the assistive technology and browser you used, and what you
          were trying to do.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
