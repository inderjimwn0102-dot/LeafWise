import Image from "next/image";
import { LuHistory, LuLeaf} from "react-icons/lu";
import Reveal from "@/components/Reveal";

const photoTips = [
  { step: "01", text: "Capture a single leaf in clear daylight." },
  { step: "02", text: "Keep the leaf sharp and fill the frame." },
  { step: "03", text: "Review your result before taking action." },
];

/**
 * "02 · Field accessibility" — supplied phone mockup with the mobile app.
 * On desktop the section is exactly one viewport tall (phone sized to the
 * viewport, not fixed px) so heading, tips, and phone all fit on screen;
 * below xl it stacks naturally.
 */
export default function FieldSection() {
  return (
    <section
      id="field"
      className="relative overflow-hidden bg-paper xl:flex xl:h-screen xl:max-h-[1100px] xl:min-h-[700px] xl:items-center"
    >
      <div className="mx-auto w-full max-w-[1728px] px-6 pt-16 pb-16 md:px-10 xl:px-[150px] xl:py-0">
        <p className="mkt-tag">02 / Field Accessibility</p>

        <div className="mt-7 flex flex-col items-start gap-12 xl:mt-8 xl:flex-row xl:items-center xl:gap-[100px]">
          {/* Introduction */}
          <Reveal className="flex w-full max-w-[590px] flex-col gap-6">
            <h2 className="d66 font-display leading-[1.16] text-ink">
              Made for the field.
              <br />
              Not just a desk.
            </h2>
            <p className="max-w-[550px] text-[19px] leading-[1.55] text-ink/70 xl:text-[22px] xl:leading-[34.1px]">
              Your next observation could be growing right outside. Take Leafwise
              with you, wherever your plants are.
            </p>

            {/* Photo tips — numbered medallions instead of loose text lines */}
            <ol className="flex list-none flex-col gap-3.5 p-0">
              {photoTips.map((tip) => (
                <li key={tip.step} className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cta/10 text-[13px] font-bold text-cta">
                    {tip.step}
                  </span>
                  <span className="text-[16px] font-medium leading-[1.5] text-ink/85 xl:text-[17px]">
                    {tip.text}
                  </span>
                </li>
              ))}
            </ol>
        

            {/* Saved-scan explanation — mini card with icon medallion */}
            <div className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5 shadow-[0_12px_28px_-18px_rgba(6,26,43,0.25)]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                <LuHistory aria-hidden="true" size={19} />
              </span>
              <div className="flex flex-col gap-1.5">
                <p className="font-display text-[20px] leading-[1.25] text-ink">
                  One garden. One scan history.
                </p>
                <p className="text-[15px] leading-[1.6] text-ink/70">
                  Sign in to keep leaf images in Supabase Storage and revisit
                  your observations across devices.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Supplied phone artwork on a soft disc, with floating chips.
              The transparent PNG already contains the Leafwise mobile
              dashboard. */}
          <Reveal
            delay={140}
            className="relative mx-auto w-full max-w-[420px] shrink-0 sm:max-w-[480px] xl:mx-0 xl:aspect-[573/956] xl:h-[min(74vh,800px)] xl:w-auto xl:max-w-none"
          >
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 aspect-square h-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-soft"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 aspect-square h-[98%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/5"
            />
            <Image
              src="/mobile.png"
              alt="Leafwise mobile dashboard on a phone showing eight scans and the Leaf Photo Guide"
              width={573}
              height={956}
              sizes="(min-width:1280px) 440px, (min-width:640px) 480px, 420px"
              className="relative h-auto w-full xl:h-full xl:object-contain"
            />
            <span className="absolute left-0 top-[16%] hidden items-center gap-2 rounded-full border border-ink/10 bg-white py-1.5 pl-1.5 pr-3.5 text-[13px] font-semibold text-ink shadow-[0_12px_24px_-12px_rgba(6,26,43,0.35)] sm:inline-flex xl:-left-10">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-healthy-tint text-healthy-text">
                <LuLeaf aria-hidden="true" size={14} />
              </span>
              38 classes
            </span>
            <span className="absolute bottom-[14%] right-0 hidden items-center gap-2 rounded-full border border-ink/10 bg-white py-1.5 pl-1.5 pr-3.5 text-[13px] font-semibold text-ink shadow-[0_12px_24px_-12px_rgba(6,26,43,0.35)] sm:inline-flex xl:-right-8">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cta/10 text-cta">
                <LuHistory aria-hidden="true" size={14} />
              </span>
              Scan history
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
