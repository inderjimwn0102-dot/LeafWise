import type { Metadata } from "next";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import InfoPage, { InfoSection } from "@/components/InfoPage";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Responsible Use & Limitations · Leafwise",
  description:
    "What a Leafwise estimate means, why confidence is not accuracy, the dataset and evaluation limits of this academic model, and how to use results safely.",
};

const checklist = [
  "Take a clear photo of a single leaf in daylight, filling the frame (see the in-app Photo Guide).",
  "Read the alternatives and notes, not just the top label — close guesses are information.",
  "Treat low confidence as “no answer”: re-photograph or observe the plant directly instead of rounding up.",
  "Look at the actual plant: spread, underside of leaves, stems, soil, and recent weather all matter and none are in the photo.",
  "Compare over days: photograph the same plant again rather than trusting one frame.",
  "Before any treatment, purchase, or disposal decision, confirm with a qualified agricultural professional or local extension service.",
];

export default function ResponsibleUsePage() {
  return (
    <InfoPage
      tag="Responsible use"
      title="Responsible use & limitations"
      intro="Leafwise is an academic project producing AI estimates for learning and observation. This page is the honest contract that goes with every result: what the prediction means, where the model is known to be weak, and how to use it without being misled by it."
    >
      <Reveal className="mt-8 sm:mt-10">
        <section className="app-card p-5 sm:p-7" aria-labelledby="short-version">
          <h2 id="short-version" className="text-[19px] font-bold leading-snug text-inkstrong sm:text-[20px]">
            The short version
          </h2>
          <p className="mt-3 text-[15px] leading-7 text-inkstrong/80">
            A Leafwise result is a{" "}
            <strong className="text-inkstrong">confidence estimate, not a diagnosis</strong>{" "}
            — and never a treatment instruction. Use it to observe more
            carefully and to prepare better questions for real expertise. If a
            decision would cost money, a crop, or the environment, verify it
            with a qualified agricultural professional first.
          </p>
        </section>
      </Reveal>

      <InfoSection title="What a result actually means" delay={60}>
        <p>
          The model outputs a probability distribution over its 38 classes; the
          app surfaces the most likely class, its percentage, and plausible
          alternatives. The three states you will see are bands on that top
          percentage:
        </p>
        <div className="flex flex-wrap gap-2" aria-label="Result states">
          <span className="app-badge-uncertain rounded-full px-3 py-1.5 text-[13px] font-semibold leading-[18px]">
            Uncertain · below 60%
          </span>
          <span className="app-badge-review rounded-full px-3 py-1.5 text-[13px] font-semibold leading-[18px]">
            Normal result · 60–90%
          </span>
          <span className="app-badge-healthy rounded-full px-3 py-1.5 text-[13px] font-semibold leading-[18px]">
            High confidence (annotated) · 90%+
          </span>
        </div>
        <p>
          Those thresholds are <strong>provisional, pending calibration</strong>{" "}
          against a properly held-out labelled set. They are not validated
          operating points — a result at 91% is labelled “high confidence” by
          convention, not by measured reliability.
        </p>
      </InfoSection>

      <InfoSection title="Why confidence is not accuracy" delay={60}>
        <p>
          Softmax confidence is not guaranteed to be calibrated: models can be
          confidently wrong, especially on inputs unlike their training data.
          That is routine for this model, because the gap between its training
          world and yours is large:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Domain shift.</strong> Plant Village images are single
            leaves on controlled, uniform backgrounds. Field photos add soil,
            hands, other leaves, shadows, motion blur, and phone-camera
            artefacts — none of which the model was trained to ignore.
            Field accuracy is unknown and expected to be materially lower.
          </li>
          <li>
            <strong>Dataset bias.</strong> Classes are single-crop,
            single-pathogen composites. Real plants can carry overlapping
            symptoms, nutrient problems, pest damage, or several issues at
            once — mixes the label set cannot express.
          </li>
          <li>
            <strong>Look-alike symptoms.</strong> Different conditions can
            produce similar spots and discolouration. Even a correct-looking
            top guess may share its symptoms with the true cause; the
            alternatives list exists precisely for this reason.
          </li>
        </ul>
      </InfoSection>

      <InfoSection title="Evaluation limits behind the model" delay={60}>
        <p>
          The academic honesty matters as much as the model: the headline
          validation accuracy (≈99.5%) comes from the training notebook only
          and has <strong>not been independently reproduced</strong>. The
          validation generator reused the augmenting training generator, so
          the figure is optimistic; the test folder contained unlabelled
          images, so no held-out labelled evaluation exists; and there are no
          per-class metrics or confusion matrix yet.{" "}
          <a href="/technology">Technology &amp; model</a> documents this in
          full, and the <a href="/roadmap">roadmap</a> puts proper evaluation
          first.
        </p>
        <p>
          “Supported” on the <a href="/supported-plants">Supported plants page</a>{" "}
          therefore means only that a class is in the model&apos;s label set —
          it is coverage, not a promise of accuracy for that condition in your
          photos.
        </p>
      </InfoSection>

      <InfoSection title="A safer way to use a result" delay={60}>
        <ul className="space-y-3">
          {checklist.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="app-badge-healthy mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                <LuCheck aria-hidden="true" size={14} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href="/photo-guide" className="app-btn-quiet px-5 py-3 text-[14px] font-semibold">
            Read the Photo Guide <LuArrowRight aria-hidden="true" size={15} />
          </a>
          <a href="/legal" className="app-btn-primary px-5 py-3 text-[14px] font-semibold">
            Legal terms <LuArrowRight aria-hidden="true" size={15} />
          </a>
        </div>
      </InfoSection>

      <InfoSection title="Academic scope, stated plainly" delay={60}>
        <p>
          Leafwise was built as an academic project to study AI-assisted leaf
          classification end to end. Its intended use is educational
          demonstration on images resembling the research dataset. Field
          diagnostics, commercial crop-health claims, and treatment decisions
          are explicitly out of scope. Used within that scope — as a second
          pair of eyes that suggests where to look next — it does its job.
          Asked to replace agronomic expertise, it would be used wrongly, and
          this page exists so that boundary is never a surprise.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
