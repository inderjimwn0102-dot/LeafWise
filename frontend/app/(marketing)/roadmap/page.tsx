import type { Metadata } from "next";
import { LuCheck, LuCompass, LuFlag } from "react-icons/lu";
import InfoPage, { InfoSection } from "@/components/InfoPage";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Roadmap & Changelog · Leafwise",
  description:
    "What has shipped in the Leafwise academic project, the evaluation improvements planned next, and longer-term ideas under exploration.",
};

type RoadmapItem = {
  title: string;
  body: string;
  status: "Shipped" | "Next" | "Exploring";
  date?: string;
};

const items: RoadmapItem[] = [
  {
    title: "Model trained and packaged for the API",
    body: "EfficientNetB3 classifier trained on the Plant Village dataset (38 classes), then rebuilt and verified weight-by-weight (all 501 weights) and exported as a TensorFlow SavedModel for the FastAPI runtime — the training notebook is never executed at request time.",
    status: "Shipped",
    date: "Model v1",
  },
  {
    title: "Prediction API and public class list",
    body: "FastAPI service exposing leaf classification with confidence estimates and alternatives, plus the public diseases endpoint that serves the same labels file that trained the model (38 classes, 14 crops).",
    status: "Shipped",
  },
  {
    title: "Web app: auth, dashboard, history, photo guide",
    body: "Next.js application with Supabase authentication and storage, a dashboard with recent scans, a deletable scan history, a 38-class browser, and a photo guide for usable leaf images.",
    status: "Shipped",
  },
  {
    title: "Unified app UI, dark mode, mobile polish",
    body: "Consistent design system across the app: persistent light/dark themes, semantic status colours shared by every screen, Lucide icons, and responsive layouts from phone to desktop (Dec 2026).",
    status: "Shipped",
    date: "10 Dec 2026",
  },
  {
    title: "Marketing pages and project documentation",
    body: "Public pages for supported plants, technology, responsible use, privacy, accessibility, and legal — plus README badges, architecture guides, and community/CI files for the open-source repository (Nov 2026).",
    status: "Shipped",
    date: "Nov 2026",
  },
  {
    title: "Proper held-out evaluation",
    body: "A labelled test set that was never used in training or validation, with per-class precision/recall/F1 and a confusion matrix — replacing the current notebook-reported metrics, which are optimistic (see Technology).",
    status: "Next",
  },
  {
    title: "Confidence calibration",
    body: "The current 60%/90% decision thresholds are provisional. Calibrating softmax confidence against held-out data would turn the uncertain/review/high-confidence states into validated operating points.",
    status: "Next",
  },
  {
    title: "Field-photo dataset",
    body: "Collecting or licensing real field photographs (varied backgrounds, lighting, occlusion, phone cameras) to measure — and eventually reduce — the domain shift between Plant Village lab images and real use.",
    status: "Next",
  },
  {
    title: "Broader crop coverage",
    body: "Extending beyond the 38 Plant Village classes toward crops and conditions common in local growing contexts, with coverage always published alongside its limitations.",
    status: "Exploring",
  },
  {
    title: "Multilingual labels and guidance",
    body: "Exploring local-language condition names and guidance so results are clearer for the growers and students the app is meant to serve.",
    status: "Exploring",
  },
  {
    title: "Scan summaries for expert conversations",
    body: "Exportable one-page summaries (photo, estimate, alternatives, dates) to take to an extension officer — reinforcing Leafwise as preparation for expertise, not a replacement for it.",
    status: "Exploring",
  },
];

const statusBadge = (status: RoadmapItem["status"]) =>
  status === "Shipped"
    ? "app-badge-healthy"
    : status === "Next"
      ? "app-badge-review"
      : "border border-line bg-surface text-inkstrong/80";

const statusIcon = (status: RoadmapItem["status"]) =>
  status === "Shipped" ? LuCheck : status === "Next" ? LuFlag : LuCompass;

export default function RoadmapPage() {
  return (
    <InfoPage
      tag="Roadmap & Changelog"
      title="Roadmap & changelog"
      intro="Leafwise is an academic project, so this roadmap is indicative rather than a product promise: shipped work is recorded honestly, and the next steps prioritise evaluation rigour — measuring what the model actually does — over adding features."
    >
      <div className="mt-8 flex flex-col gap-5 sm:mt-10">
        {items.map((item, index) => {
          const StatusIcon = statusIcon(item.status);
          return (
            <Reveal key={item.title} delay={index * 40}>
              <article className="app-card app-lift p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold leading-[18px] ${statusBadge(item.status)}`}
                  >
                    <StatusIcon aria-hidden="true" size={13} />
                    {item.status}
                  </span>
                  {item.date ? (
                    <span className="text-[12px] font-medium text-muted">{item.date}</span>
                  ) : null}
                </div>
                <h2 className="mt-3 text-[18px] font-bold leading-snug text-inkstrong">
                  {item.title}
                </h2>
                <p className="mt-2 text-[15px] leading-7 text-inkstrong/80">{item.body}</p>
              </article>
            </Reveal>
          );
        })}
      </div>

      <InfoSection title="How to read this page" delay={60}>
        <p>
          <strong>Shipped</strong> means the work exists in the project today.
          {" "}<strong>Next</strong> means planned academic follow-up, in roughly
          priority order — trustworthy evaluation first.{" "}
          <strong>Exploring</strong> ideas are under consideration and may
          change or be dropped as the research questions evolve. For the
          technical reasoning behind shipped steps, see{" "}
          <a href="/technology">Technology &amp; model</a>; for honest limits,
          see <a href="/responsible-use">Responsible use</a>.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
