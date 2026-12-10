import Image from "next/image";
import {
  LuArrowRight,
  LuCpu,
  LuDatabase,
  LuGauge,
  LuGlobe,
  LuScanSearch,
  LuServer,
} from "react-icons/lu";
import Reveal from "@/components/Reveal";
import { soilBg } from "@/lib/assets";

const pillars = [
  {
    step: "STEP 01",
    icon: <LuScanSearch aria-hidden="true" size={22} />,
    title: "Image validation & preparation",
    body: "Quality checks help catch blurry or poorly lit images before normalizing each leaf for the model.",
    tag: "PILLOW / NUMPY",
  },
  {
    step: "STEP 02",
    icon: <LuCpu aria-hidden="true" size={22} />,
    title: "EfficientNetB3 inference",
    body: "The image is classified across 38 healthy and diseased leaf classes through a focused prediction API.",
    tag: "TENSORFLOW / FASTAPI",
  },
  {
    step: "STEP 03",
    icon: <LuGauge aria-hidden="true" size={22} />,
    title: "Transparent estimates",
    body: "Read confidence scores, compare alternatives and understand the limits before your next step.",
    tag: "CONTEXT / RESPONSIBLE USE",
  },
];

const stack = [
  { icon: <LuGlobe aria-hidden="true" size={14} />, label: "NEXT.JS FRONTEND" },
  { icon: <LuServer aria-hidden="true" size={14} />, label: "FASTAPI INFERENCE" },
  { icon: <LuDatabase aria-hidden="true" size={14} />, label: "SUPABASE AUTH & STORAGE" },
];

/** "04 · How it works" — soil artwork with glass pipeline cards. */
export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-soil-dark"
    >
      <Image
        src={soilBg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-[center_top]"
      />

      <div className="relative mx-auto flex w-full max-w-[1728px] flex-col items-center px-6 pt-16 pb-16 text-center md:px-10 xl:px-[140px] xl:pt-[126px] xl:pb-[120px]">
        <p className="mkt-tag">
          04 / How It Works
        </p>
        <h2 className="d64 mt-6 font-display leading-[1.16] text-paper xl:mt-[33px]">
          Good insights start at the roots.
        </h2>
        <p className="mt-4 max-w-[680px] text-[18px] leading-[1.55] text-paper/85 xl:mt-[36px] xl:text-[21px] xl:leading-[32.55px]">
          A considered pipeline. From image quality to a transparent estimate.
        </p>

        <div className="mt-12 grid w-full max-w-[1448px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:mt-[55px]">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 130} className="h-full">
              <article className="flex h-full flex-col gap-5 rounded-[24px] border border-white/25 bg-white/10 p-6 text-left shadow-[0_18px_36px_-24px_rgba(0,0,0,0.55)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/15 xl:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-paper text-soil-dark">
                    {pillar.icon}
                  </span>
                  <span className="rounded-full border border-white/30 px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-paper/85">
                    {pillar.step}
                  </span>
                </div>
                <h3 className="font-display text-[24px] leading-[1.2] text-paper">
                  {pillar.title}
                </h3>
                <p className="flex-1 text-[15px] leading-[1.6] text-paper/80 xl:text-[16px]">
                  {pillar.body}
                </p>
                <span className="self-start rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-paper/75">
                  {pillar.tag}
                </span>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Architecture stack */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 xl:mt-[45px]">
          {stack.map((item, index) => (
            <div key={item.label} className="flex items-center gap-3">
              {index > 0 && (
                <LuArrowRight
                  aria-hidden="true"
                  size={18}
                  className="hidden text-paper/70 sm:block"
                />
              )}
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[12px] font-semibold tracking-[0.06em] text-paper backdrop-blur-sm">
                {item.icon}
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
