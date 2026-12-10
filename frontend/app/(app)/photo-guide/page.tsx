import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/app/PageHeader";
import { Icon } from "@/components/app/icons";

export const metadata: Metadata = { title: "Photo Guide · Leafwise" };
export const instant = false;

const TIPS = [
  {
    icon: "focus" as const,
    title: "Keep it in focus",
    body: "Fill the frame with one leaf. Make sure its surface, edges, and any visible spots are sharp.",
  },
  {
    icon: "sun" as const,
    title: "Find natural light",
    body: "Choose soft, even daylight. Avoid flash, strong shadows, and direct glare on the leaf.",
  },
  {
    icon: "image" as const,
    title: "Keep the scene simple",
    body: "Use a plain background and keep fingers, other leaves, and busy scenery out of the way.",
  },
];

const BEFORE_UPLOAD = [
  "One leaf, fully visible",
  "Natural light and a sharp image",
  "A supported crop from the class library",
];

const AVOID = [
  "Blurry, very dark, or overexposed photos",
  "Screenshots, collages, or multiple leaves",
  "Treating a possible match as a diagnosis",
];

export default function PhotoGuidePage() {
  return (
    <>
      <PageHeader title="Photo Guide" />
      <div className="mb-7 max-w-[780px]">
        <p className="app-eyebrow">Leaf photo guide</p>
        <p className="mt-2 text-[16px] leading-6 text-muted">
          Ensure accurate results with clear photos. A few thoughtful details make a difference.
        </p>
      </div>

      <section
        className="app-card grid overflow-hidden md:grid-cols-2"
        aria-labelledby="photo-hero-heading"
      >
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-soft px-3 py-1.5 text-[12px] font-semibold text-inkstrong">
            <Icon name="image" size={14} />
            Better photos, better matches
          </p>
          <h2
            id="photo-hero-heading"
            className="mt-5 max-w-[420px] text-[30px] font-bold leading-[1.08] tracking-[-0.035em] text-inkstrong sm:text-[40px]"
          >
            Give your leaf the spotlight.
          </h2>
          <p className="mt-4 max-w-[480px] text-[15px] leading-6 text-muted">
            You don&apos;t need a special camera. A clear, well-lit photo helps the model see the
            details that matter.
          </p>
          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <Link
              href="/predict"
              className="app-btn-primary w-full px-6 py-3.5 text-[15px] sm:w-auto"
            >
              Scan a leaf <Icon name="arrowRight" size={17} />
            </Link>
            <Link
              href="/classes"
              className="app-btn-quiet w-full px-6 py-3.5 text-[15px] font-semibold sm:w-auto"
            >
              See supported crops
            </Link>
          </div>
        </div>
        <div className="relative h-[240px] sm:h-[280px] md:h-full md:min-h-[340px]">
          <Image
            src="/images/greenhouse-garden-illustration.webp"
            alt="Illustration of seedlings and plants growing in a greenhouse garden"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 560px"
            className="object-cover object-bottom"
          />
        </div>
      </section>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {TIPS.map((tip, index) => (
          <section key={tip.title} className="app-card app-lift p-6 sm:p-7">
            <div className="flex items-start justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-soft text-inkstrong">
                <Icon name={tip.icon} size={22} />
              </span>
              <span className="rounded-full bg-soft px-2.5 py-1 text-[12px] font-bold text-muted">
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-6 text-[18px] font-bold text-inkstrong">{tip.title}</h3>
            <p className="mt-2 text-[14px] leading-6 text-muted">{tip.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2" id="support">
        <section className="app-card app-lift p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="app-badge-healthy flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
              <Icon name="check" size={18} />
            </span>
            <h3 className="text-[18px] font-bold text-inkstrong">Before you upload</h3>
          </div>
          <ul className="mt-5 space-y-3 text-[14px] leading-6 text-muted">
            {BEFORE_UPLOAD.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="app-badge-healthy mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                  <Icon name="check" size={13} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section className="app-card app-lift p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="app-badge-uncertain flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
              <Icon name="close" size={17} />
            </span>
            <h3 className="text-[18px] font-bold text-inkstrong">A few things to avoid</h3>
          </div>
          <ul className="mt-5 space-y-3 text-[14px] leading-6 text-muted">
            {AVOID.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="app-badge-uncertain mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                  <Icon name="close" size={12} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="app-card-flat mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 py-4 text-center text-[13px] text-muted">
        <span>JPG or PNG</span>
        <span aria-hidden="true">·</span>
        <span>One leaf at a time</span>
        <span aria-hidden="true">·</span>
        <span>Your observations stay in your private history</span>
      </p>
    </>
  );
}
