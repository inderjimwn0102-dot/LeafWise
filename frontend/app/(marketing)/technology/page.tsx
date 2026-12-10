import type { Metadata } from "next";
import { LuArrowRight } from "react-icons/lu";
import InfoPage, { InfoSection } from "@/components/InfoPage";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Technology & Model · Leafwise",
  description:
    "Why Leafwise chose Next.js, FastAPI, TensorFlow, and Supabase, and how its EfficientNetB3 plant-disease model works — an academic project documented honestly, limitations included.",
};

const pipeline = [
  {
    step: "01",
    title: "Upload & validation",
    body: "The leaf photo is checked before inference: readable image, correct orientation (EXIF transpose), and conversion to RGB. Unusable images fail early with a clear message instead of a confident wrong answer.",
  },
  {
    step: "02",
    title: "Preprocessing contract",
    body: "The image is resized to 224 × 224 with nearest-neighbour interpolation and scaled to float32 in [0, 1] — replicated exactly from training. The saved model then applies its own internal rescaling layers, a deliberate double-scaling quirk preserved so runtime matches training.",
  },
  {
    step: "03",
    title: "EfficientNetB3 inference",
    body: "An EfficientNetB3 backbone (ImageNet weights) with global pooling and a 38-way softmax head scores every class at once, returning a probability for each of the 38 healthy/disease classes.",
  },
  {
    step: "04",
    title: "Confidence states",
    body: "The top prediction is banded provisionally: below 60% is flagged uncertain, 60–90% is a normal result, and 90%+ is annotated high confidence. These thresholds await calibration against held-out data.",
  },
  {
    step: "05",
    title: "Result, notes & history",
    body: "The app shows the likely class, its confidence, alternatives, and symptom notes. Signed-in scans are stored so history can be reviewed and compared over time.",
  },
];

const stack = [
  {
    id: "stack-nextjs",
    layer: "Frontend",
    title: "Next.js + TypeScript",
    body: "One framework for the public marketing pages (statically generated for speed and SEO) and the authenticated app. TypeScript keeps the API contracts between UI and backend explicit, which matters when a wrong field can silently mislabel a result.",
  },
  {
    id: "stack-fastapi",
    layer: "Backend API",
    title: "FastAPI (Python)",
    body: "A small, focused prediction service. Python is where the ML ecosystem lives, and FastAPI gives a typed, documented HTTP API without a heavy framework — the model stays behind a clean boundary the frontend never reaches into.",
  },
  {
    id: "stack-tensorflow",
    layer: "Machine learning",
    title: "TensorFlow / Keras SavedModel",
    body: "The model was trained in TensorFlow/Keras, so the runtime artefact is a SavedModel exported from the rebuilt architecture with every weight verified by name. Training and serving use the same numerical path — no framework translation surprises.",
  },
  {
    id: "stack-supabase",
    layer: "Data & auth",
    title: "Supabase",
    body: "Managed authentication, Postgres database, and file storage. An academic project gains secure sign-in and per-user scan history without building (and securing) custom auth infrastructure — effort stays on the research question.",
  },
  {
    id: "stack-design-system",
    layer: "Design system",
    title: "Tokenised UI + Lucide icons",
    body: "Shared colour/type tokens and semantic status colours (healthy / review / uncertain) mean the marketing pages and the app cannot quietly drift into different products, and status is never conveyed by colour alone.",
  },
  {
    id: "stack-notebook",
    layer: "Research artefact",
    title: "Notebook, kept out of runtime",
    body: "The training notebook lives in the repository as research documentation. It is never executed in the request path: the API serves the packaged SavedModel and an authoritative labels file, so results are reproducible from versioned artefacts.",
  },
];

export default function TechnologyPage() {
  return (
    <InfoPage
      tag="Technology"
      title="Technology & model"
      intro="Leafwise is an academic project, so its technology choices favour clarity, reproducibility, and honest evaluation over novelty. This page explains the stack, how the model works, and — just as importantly — where the evidence is still thin."
    >
      {/* Inference pipeline */}
      <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-2 xl:grid-cols-3">
        {pipeline.map((item, index) => (
          <Reveal key={item.step} delay={index * 70} className="h-full">
            <section className="app-card app-lift h-full p-5 sm:p-6">
              <p className="text-[12px] font-bold tracking-[0.08em] text-cta">{item.step}</p>
              <h2 className="mt-2 text-[17px] font-bold leading-snug text-inkstrong">
                {item.title}
              </h2>
              <p className="mt-2 text-[14px] leading-6 text-muted">{item.body}</p>
            </section>
          </Reveal>
        ))}
        <Reveal delay={pipeline.length * 70} className="h-full">
          <section className="app-card h-full border-dashed p-5 sm:p-6">
            <p className="text-[12px] font-bold tracking-[0.08em] text-muted">IN SCOPE</p>
            <h2 className="mt-2 text-[17px] font-bold leading-snug text-inkstrong">
              Educational classification
            </h2>
            <p className="mt-2 text-[14px] leading-6 text-muted">
              In scope: classifying leaf images resembling the Plant Village
              dataset. Out of scope: field diagnosis and treatment decisions.
              The detailed limits live on{" "}
              <a href="/responsible-use" className="font-semibold text-inkstrong underline underline-offset-4 hover:text-cta">
                Responsible use
              </a>
              .
            </p>
          </section>
        </Reveal>
      </div>

      <InfoSection title="How the model works" delay={60} id="model">
        <p>
          <strong>Architecture.</strong> EfficientNetB3 pre-trained on ImageNet,
          followed by global pooling and a dense 38-class softmax layer. One
          photo goes in; a probability distribution over 38 single-label
          classes (14 crops, healthy leaves included) comes out.
        </p>
        <p>
          <strong>Why EfficientNetB3?</strong> Transfer learning lets a model
          that already understands generic image structure learn leaf symptoms
          from a course-scale dataset. The B3 scale is a deliberate
          accuracy–efficiency trade-off: strong published ImageNet performance
          per parameter, in a size practical to serve from a small API. For an
          academic study, a well-understood backbone with documented behaviour
          beats chasing the largest available network.
        </p>
        <p>
          <strong>Preprocessing contract.</strong> EXIF orientation transpose →
          RGB conversion → resize to 224 × 224 (nearest neighbour) → divide by
          255 into float32. The saved model internally applies{" "}
          <code className="rounded bg-soft px-1.5 py-0.5 text-[13px] font-semibold text-inkstrong">Rescaling(1/255) → Normalization → Rescaling</code>,
          so training used deliberate double scaling. Standard ImageNet
          mean/std preprocessing must <em>not</em> be applied — it would
          silently change predictions. This contract is versioned in{" "}
          <code className="rounded bg-soft px-1.5 py-0.5 text-[13px] font-semibold text-inkstrong">preprocessing.json</code>{" "}
          beside the model.
        </p>
        <p>
          <strong>From notebook to runtime.</strong> The original research
          artefact (a Keras <code className="rounded bg-soft px-1.5 py-0.5 text-[13px] font-semibold text-inkstrong">.h5</code> file)
          was converted by rebuilding the documented architecture and copying
          all 501 weights by name, verifying shape and exact values, then
          exporting a TensorFlow SavedModel and checking the frozen-graph
          round-trip produces identical predictions.
        </p>
      </InfoSection>

      <InfoSection title="Training data and metrics — with caveats" delay={60}>
        <p>
          The model trained on the <strong>Plant Village</strong> research
          dataset: 70,295 training images and 17,572 validation images across
          the 38 classes. The training notebook reports 99.5% validation
          accuracy — <strong>notebook-reported only, not independently
          reproduced</strong> for this packaging. Treat that number as a claim
          about a laboratory benchmark, not field performance.
        </p>
        <p>Known evaluation weaknesses, stated plainly:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            The validation generator reused the augmenting training generator
            with shuffling, so reported validation accuracy is optimistic.
          </li>
          <li>
            The notebook&apos;s test folder held 33 unlabelled images — no
            held-out labelled evaluation was performed.
          </li>
          <li>
            No per-class precision/recall/F1 or confusion matrix exists yet, so
            <em> which</em> classes confuse the model is unknown.
          </li>
          <li>
            Plant Village leaves are photographed on controlled backgrounds;
            field-image accuracy is unknown and expected to be materially lower.
          </li>
        </ul>
        <p>
          Closing these gaps is the first item on the{" "}
          <a href="/roadmap">roadmap</a> — for an academic project, a smaller
          honest number from a held-out set is worth more than a larger
          optimistic one.
        </p>
        <div className="flex flex-wrap gap-2 pt-1" aria-label="Decision thresholds (provisional)">
          <span className="app-badge-uncertain rounded-full px-3 py-1.5 text-[13px] font-semibold leading-[18px]">
            Uncertain · top-1 &lt; 60%
          </span>
          <span className="app-badge-review rounded-full px-3 py-1.5 text-[13px] font-semibold leading-[18px]">
            Normal result · 60–90%
          </span>
          <span className="app-badge-healthy rounded-full px-3 py-1.5 text-[13px] font-semibold leading-[18px]">
            High confidence (annotated) · ≥ 90%
          </span>
        </div>
      </InfoSection>

      {/* Stack choices */}
      <Reveal className="mt-8 sm:mt-10">
        <h2 className="text-[22px] font-bold tracking-[-0.02em] text-inkstrong sm:text-[26px]">
          Why this stack
        </h2>
        <p className="mt-2 max-w-[720px] text-[15px] leading-7 text-muted">
          Each layer was chosen for fit and learnability, not fashion — and to
          keep the research focus on the model and its evaluation.
        </p>
      </Reveal>
      <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {stack.map((item, index) => (
          <Reveal key={item.title} delay={index * 60} className="h-full">
            <section id={item.id} className="app-card app-lift h-full scroll-mt-24 p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted">
                {item.layer}
              </p>
              <h3 className="mt-1.5 text-[17px] font-bold leading-snug text-inkstrong">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-6 text-muted">{item.body}</p>
            </section>
          </Reveal>
        ))}
      </div>

      <InfoSection title="See the classes it knows" delay={60}>
        <p>
          Coverage is published in full on{" "}
          <a href="/supported-plants">Supported plants &amp; conditions</a> —
          remembering that a listed class describes the model&apos;s label set,
          not guaranteed accuracy on your photos.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href="/supported-plants" className="app-btn-quiet px-5 py-3 text-[14px] font-semibold">
            Browse the 38 classes <LuArrowRight aria-hidden="true" size={15} />
          </a>
          <a href="/responsible-use" className="app-btn-primary px-5 py-3 text-[14px] font-semibold">
            Limitations &amp; responsible use <LuArrowRight aria-hidden="true" size={15} />
          </a>
        </div>
      </InfoSection>
    </InfoPage>
  );
}
