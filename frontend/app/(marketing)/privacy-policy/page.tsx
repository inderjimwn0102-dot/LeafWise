import type { Metadata } from "next";
import InfoPage, { InfoSection } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Privacy Policy · Leafwise",
  description:
    "What Leafwise collects when you scan a leaf, how it is used, and the controls you have over your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <InfoPage
      tag="Privacy"
      title="Privacy Policy"
      intro="Leafwise is an educational plant-health tool: you upload a photo of a leaf and get an AI estimate. This page explains, in plain language, what information that involves. Last updated 10 December 2026."
    >
      <InfoSection title="What we collect">
        <p>
          <strong className="text-ink">Your account details.</strong> When you
          sign up, your email address (and display name, if you provide one) is
          handled by Supabase Auth so you can sign in securely.
        </p>
        <p>
          <strong className="text-ink">Leaf photos and scan results.</strong>{" "}
          Photos you submit for scanning are sent to the Leafwise prediction
          API. If you are signed in, the photo and its result are stored so
          they appear in your scan history.
        </p>
        <p>
          <strong className="text-ink">Small local preferences.</strong> Your
          light/dark theme choice is saved in your browser storage on your own
          device. We do not use advertising trackers.
        </p>
      </InfoSection>

      <InfoSection title="How we use it" delay={60}>
        <p>
          Your photo is processed to produce a predicted class and confidence
          estimate, and — for signed-in users — kept in your history so you
          can revisit past scans across devices. Account information is used
          only to operate sign-in and protect your history.
        </p>
        <p>
          We do not sell personal information, and we do not use your leaf
          photos for advertising.
        </p>
      </InfoSection>

      <InfoSection title="Where it is processed" delay={60}>
        <p>
          Leafwise runs on managed services: Supabase provides authentication,
          the database, and file storage; a FastAPI service runs the
          classification model; and the site itself is served by the hosting
          provider for this project. Data is transferred to these providers
          only as needed to run the features you use.
        </p>
      </InfoSection>

      <InfoSection title="How long we keep it" delay={60}>
        <p>
          Signed-in photos and results are kept in your history while your
          account exists, so your past observations remain available to you.
          You can delete individual scans from History at any time (open a
          scan and use its delete control).
        </p>
      </InfoSection>

      <InfoSection title="Your controls" delay={60}>
        <p>
          You can delete scans from your History, sign out at any time, and
          clear your browser storage to remove locally saved preferences such
          as your theme. To request deletion of your account or its data,
          contact the Leafwise maintainers through the GitHub repository
          where this project is published.
        </p>
        <p>
          For how predictions should (and should not) be used, see{" "}
          <a href="/responsible-use">Responsible use</a> and the{" "}
          <a href="/legal">Legal page</a>.
        </p>
      </InfoSection>

      <InfoSection title="Changes to this policy" delay={60}>
        <p>
          If Leafwise changes how data is handled, this page will be updated
          with a new “last updated” date. Leafwise is an educational project
          and may evolve; please check back periodically.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
