import Image from "next/image";
import { LuArrowUpRight, LuGraduationCap, LuShovel, LuTractor } from "react-icons/lu";
import Reveal from "@/components/Reveal";
import { cropAsset } from "@/lib/plant-assets";

const stories = [
  {
    eyebrow: "Home gardeners",
    icon: <LuShovel aria-hidden="true" size={17} />,
    quote: "“What’s happening to my tomatoes?”",
    body: "Spot early fungal-looking marks before they spread. Compare visible symptoms and keep a record of what changes over time.",
    cta: "Start with a garden leaf",
    href: "#quick-scan",
    image: cropAsset("Tomato").image,
    alt: "Tomato crop",
  },
  {
    eyebrow: "Smallholder farmers",
    icon: <LuTractor aria-hidden="true" size={17} />,
    quote: "“Which plants need a closer look?”",
    body: "Triage a suspicious leaf before speaking with an extension officer. Bring an image and a clearer question—not a treatment assumption.",
    cta: "Prepare for a field visit",
    href: "#quick-scan",
    image: cropAsset("Corn (maize)").image,
    alt: "Corn crop",
  },
];

/** "06 · Use cases" — audience stories with the app's crop photos. */
export default function UseCasesSection() {
  return (
    <section id="use-cases" className="relative bg-paper">
      <div className="mx-auto w-full max-w-[1728px] px-6 pt-16 pb-16 md:px-10 xl:px-[116px] xl:pt-[110px] xl:pb-[110px]">
        <p className="mkt-tag">06 / Use Cases</p>

        <div className="mt-6 flex flex-col gap-4 xl:mt-[29px] xl:flex-row xl:items-end xl:justify-between xl:gap-[60px]">
          <h2 className="d64 font-display leading-[1.16] text-ink">
            For everyone who grows.
          </h2>
          <p className="max-w-[420px] text-[16px] leading-[1.6] text-ink/60">
            Gardeners, farmers, and students use Leafwise differently — but
            always as a starting point for a closer look, never the final word.
          </p>
        </div>

        {/* Story cards — photo band, icon medallion, quote, pill CTA */}
        <div className="mt-10 grid grid-cols-1 gap-7 xl:mt-[40px] xl:grid-cols-2">
          {stories.map((story, index) => (
            <Reveal key={story.eyebrow} delay={index * 130} className="h-full">
              <article className="mkt-card group flex h-full flex-col overflow-hidden">
                <div className="relative h-[170px] w-full shrink-0 overflow-hidden bg-soft sm:h-[190px]">
                  <Image
                    src={story.image}
                    alt={story.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 700px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-forest shadow-[0_6px_16px_rgba(16,52,59,0.18)]">
                    {story.icon}
                  </span>
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-forest shadow-[0_6px_16px_rgba(16,52,59,0.18)]">
                    {story.eyebrow}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6 xl:p-8">
                  <h3 className="text-[26px] font-display leading-[1.25] text-ink xl:text-[30px]">
                    {story.quote}
                  </h3>
                  <p className="max-w-[560px] text-[16px] leading-[1.6] text-ink/70 xl:text-[17px]">
                    {story.body}
                  </p>
                  <a
                    href={story.href}
                    className="app-btn-quiet mt-auto h-11 w-fit px-5 text-[14px] font-semibold"
                  >
                    {story.cta}
                    <LuArrowUpRight aria-hidden="true" size={16} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Student strip */}
        <Reveal className="mkt-card mt-7 flex flex-col gap-6 p-6 xl:mt-8 xl:flex-row xl:items-center xl:gap-[48px] xl:px-[38px] xl:py-8">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cta text-white shadow-[0_10px_20px_-10px_rgba(239,101,69,0.7)]">
              <LuGraduationCap aria-hidden="true" size={22} />
            </span>
            <div className="flex flex-col gap-1">
              <p className="text-[11px] font-bold uppercase leading-[16px] tracking-[0.08em] text-cta">
                Agriculture students
              </p>
              <h3 className="text-[24px] font-display leading-[1.2] text-ink xl:text-[28px]">
                Turn observation into learning.
              </h3>
            </div>
          </div>
          <p className="max-w-[640px] text-[16px] leading-[1.6] text-ink/70 xl:text-[17px]">
            Connect leaf symptoms with class predictions. Compare similar
            conditions and learn why image quality and uncertainty matter.
          </p>
          <a
            href="#live-preview"
            className="app-btn-quiet h-11 w-fit shrink-0 px-5 text-[14px] font-semibold xl:ml-auto"
          >
            Explore the sample leaves
            <LuArrowUpRight aria-hidden="true" size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
