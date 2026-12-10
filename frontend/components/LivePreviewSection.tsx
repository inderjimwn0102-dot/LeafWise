import Image from "next/image";
import { LuImages, LuLeaf, LuScanLine } from "react-icons/lu";
import Reveal from "@/components/Reveal";
import { twilightBg } from "@/lib/assets";

const facts = [
  {
    icon: <LuLeaf aria-hidden="true" size={22} />,
    value: "38",
    label: "SUPPORTED CLASSES",
    caption: "14 plants — healthy and diseased",
  },
  {
    icon: <LuScanLine aria-hidden="true" size={22} />,
    value: "224 × 224",
    label: "RGB MODEL INPUT",
    caption: "One clear leaf, sized for the model",
  },
  {
    icon: <LuImages aria-hidden="true" size={22} />,
    value: "3",
    label: "LEAVES TO TRY",
    caption: "Start with a sample below",
  },
];

/** "05 · Live preview" — night landscape and the three model facts, kept simple. */
export default function LivePreviewSection() {
  return (
    <section
      id="live-preview"
      className="relative overflow-hidden bg-night xl:min-h-[920px]"
    >
      <Image
        src={twilightBg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-night/45 via-night/20 to-night/60"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex w-full max-w-[1728px] flex-col items-center px-6 pt-16 pb-16 text-center md:px-10 xl:px-[180px] xl:pt-[130px] xl:pb-[130px]">
        <p className="mkt-tag">05 / Live Preview</p>
        <h2 className="d64 mt-6 font-display leading-[1.15] text-paper xl:mt-[30px]">
          Curious? Start with a leaf.
        </h2>
        <p className="mt-4 max-w-[560px] text-[18px] leading-[1.55] text-paper/85 xl:mt-[28px] xl:text-[20px] xl:leading-[31px]">
          Explore an example before you scan your own.
        </p>

        {/* Model facts — frosted glass cards, same register as How It Works.
            Hover lifts the card; the border colour never changes. */}
        <div className="mt-12 grid w-full max-w-[1100px] grid-cols-1 gap-5 sm:grid-cols-3 xl:mt-[72px] xl:gap-6">
          {facts.map((fact, index) => (
            <Reveal key={fact.label} delay={index * 130} className="h-full">
              <div className="flex h-full flex-col items-center gap-3 rounded-[24px] border border-white/25 bg-white/10 px-6 py-7 shadow-[0_18px_36px_-24px_rgba(0,0,0,0.55)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/15">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-paper text-night">
                  {fact.icon}
                </span>
                <span className="d42 font-display leading-[1.15] text-paper">
                  {fact.value}
                </span>
                <span className="text-[11px] font-bold tracking-[0.14em] text-paper/85">
                  {fact.label}
                </span>
                <span className="text-[13.5px] leading-[1.5] text-paper/70">
                  {fact.caption}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
