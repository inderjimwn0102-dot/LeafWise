import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import InfoPage, { InfoSection } from "@/components/InfoPage";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About · Leafwise",
  description:
    "Leafwise is an academic project exploring AI-assisted plant leaf disease classification — what it does, why it was built, and its intended scope.",
};

const audiences = [
  {
    title: "Students & learners",
    body: "Anyone studying plant pathology, machine learning, or software engineering who wants a working example of a complete ML system — dataset, model, API, and product — to experiment with and learn from.",
  },
  {
    title: "Home gardeners",
    body: "Growers who notice spots or discolouration on a leaf and want a structured second opinion to compare against what they observe, before deciding on a next step.",
  },
  {
    title: "Smallholder farmers",
    body: "Demonstration users exploring whether a phone photo can help organise observations ahead of a conversation with a local extension officer or agricultural professional.",
  },
];

export default function AboutPage() {
  return (
    <InfoPage
      tag="About"
      title="An academic project, built end to end"
      intro="Leafwise is an academic project that explores AI-assisted plant leaf disease classification. It was built to study the full journey — research dataset, trained model, prediction API, and a usable web app — and to be honest about what such a system can and cannot do. It is an educational demonstration, not a commercial diagnostic service."
    >
      <InfoSection title="Why Leafwise exists">
        <p>
          Plant diseases are a major threat to yields and food security, and
          early identification matters: a problem spotted when a few leaves are
          affected is far easier to respond to than one found after it spreads.
          Yet expert help is not always nearby, and a grower with a suspicious
          leaf often has only questions — <em>what is this, and how serious
          could it be?</em>
        </p>
        <p>
          Leafwise investigates one narrow, testable version of that problem:
          given a photo of a single leaf, can a trained classifier return a
          useful, clearly-qualified estimate that helps the user observe better
          and ask better questions? The project treats the confidence estimate,
          its limits, and the dataset behind it as first-class parts of the
          answer — not footnotes.
        </p>
      </InfoSection>

      <InfoSection title="What Leafwise does" delay={60}>
        <p>
          <strong>Upload a leaf photo.</strong> The image is validated and
          prepared exactly as the model expects (see{" "}
          <Link href="/technology">Technology &amp; model</Link>).
        </p>
        <p>
          <strong>Classify across 38 classes.</strong> An EfficientNetB3 model
          trained on the Plant Village research dataset predicts one of 38
          healthy/disease classes across 14 crop types, with a confidence
          estimate and alternative possibilities.
        </p>
        <p>
          <strong>Review and keep a record.</strong> Signed-in users can revisit
          past scans in their History, compare changes over time, and read the
          symptom notes attached to each result.
        </p>
        <p>
          Every result is framed as an estimate to support observation and
          learning — never as a diagnosis or treatment instruction. The{" "}
          <Link href="/responsible-use">responsible use page</Link> explains
          the limits in detail.
        </p>
      </InfoSection>

      <Reveal className="mt-5 sm:mt-6">
        <div className="grid gap-5 md:grid-cols-3">
          {audiences.map((audience, index) => (
            <Reveal key={audience.title} delay={index * 80} className="h-full">
              <section className="app-card app-lift h-full p-5 sm:p-6">
                <h2 className="text-[17px] font-bold leading-snug text-inkstrong">
                  {audience.title}
                </h2>
                <p className="mt-2 text-[14px] leading-6 text-muted">{audience.body}</p>
              </section>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <InfoSection title="The academic context" delay={60}>
        <p>
          Leafwise was designed and built as an academic project: a research
          notebook trained the classifier, the trained model was packaged and
          verified for a production-style API, and a web application was built
          around it with authentication, history, and a photo guide. Choosing
          boring, managed technology at each layer (Next.js, FastAPI,
          TensorFlow, Supabase) kept the focus on the research question —
          <em> how well can classification assist observation, and where does
          it break down?</em>
        </p>
        <p>
          That framing shapes everything here. Metrics are reported with their
          caveats, coverage is never presented as accuracy, and the roadmap
          prioritises proper evaluation over new features. If you are reviewing
          Leafwise as coursework or research, the{" "}
          <Link href="/technology">Technology &amp; model page</Link> documents
          the stack choices, the model pipeline, and the known evaluation
          weaknesses; the <Link href="/roadmap">roadmap</Link> records what has
          shipped and what the next academic steps are.
        </p>
      </InfoSection>

      <InfoSection title="What Leafwise is not" delay={60}>
        <p>
          Leafwise is not a validated field diagnostic tool, not a substitute
          for a qualified agricultural professional, and not a source of
          treatment recommendations. Its model learned from controlled,
          single-leaf laboratory-style images, so real-world field photos are
          expected to reduce accuracy — possibly by a lot. It exists to teach,
          demonstrate, and open a better conversation with real expertise,
          which is exactly the boundary an academic prototype should draw
          clearly.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/technology" className="app-btn-quiet px-5 py-3 text-[14px] font-semibold">
            How the model works <LuArrowRight aria-hidden="true" size={15} />
          </Link>
          <Link href="/signup" className="app-btn-primary px-5 py-3 text-[14px] font-semibold">
            Try the demo <LuArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </InfoSection>
    </InfoPage>
  );
}
