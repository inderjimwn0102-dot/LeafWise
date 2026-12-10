import type { Metadata } from "next";
import InfoPage, { InfoSection } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Terms of Use · Leafwise",
  description:
    "The terms for using Leafwise: an educational AI leaf-classification service, supplied as-is without professional-advice guarantees.",
};

export default function TermsOfUsePage() {
  return (
    <InfoPage
      tag="Legal"
      title="Terms of Use"
      intro="By using Leafwise you agree to these terms. Leafwise is an educational project that provides AI estimates for leaf photos — please read the limits below before relying on a result. Last updated 10 December 2026."
    >
      <InfoSection title="The service">
        <p>
          Leafwise classifies photos of plant leaves into one of 38
          healthy/disease classes and shows a confidence estimate with
          alternatives and notes. Features may change, be added, or be
          withdrawn at any time; the service is provided “as is” and “as
          available” without warranties of accuracy, availability, or fitness
          for a particular purpose.
        </p>
      </InfoSection>

      <InfoSection title="Not professional advice" delay={60}>
        <p>
          Leafwise is <strong className="text-ink">not a substitute for a qualified agricultural
          professional</strong>. Predictions are estimates based on a
          controlled-background research dataset (Plant Village) and may be
          wrong, especially for real-world field photos. Always verify a
          result with direct observation and local expertise before making
          planting, treatment, or purchasing decisions.
        </p>
      </InfoSection>

      <InfoSection title="Your responsibilities" delay={60}>
        <p>
          Only upload leaf photos you have the right to use. Use Leafwise for
          lawful, personal, educational, or garden/agriculture purposes; do
          not misuse the service, attempt to disrupt it, or misrepresent its
          estimates as professional diagnoses. If you create an account, keep
          your credentials confidential and accurate information up to date.
        </p>
      </InfoSection>

      <InfoSection title="Your photos" delay={60}>
        <p>
          Your photos remain yours. When you are signed in, Leafwise stores
          them (via Supabase Storage) only to show your scan history back to
          you; see the <a href="/privacy-policy">Privacy Policy</a> for
          details and deletion controls. Site content, design, and copy belong
          to the Leafwise project; class names describe a public research
          dataset.
        </p>
      </InfoSection>

      <InfoSection title="Limitation of liability" delay={60}>
        <p>
          To the maximum extent permitted by law, the Leafwise project and its
          maintainers are not liable for crop losses, treatment costs, or
          other consequences arising from decisions made solely on the basis
          of Leafwise estimates. The responsible-use guidance on the{" "}
          <a href="/legal">Legal page</a> forms part of these terms.
        </p>
      </InfoSection>

      <InfoSection title="Changes and contact" delay={60}>
        <p>
          These terms may be updated as the project evolves; the “last
          updated” date above will change accordingly. Questions about these
          terms can be raised through the GitHub repository where Leafwise is
          published.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
