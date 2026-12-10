import Image from "next/image";
import { LuArrowUpRight, LuCamera, LuGauge, LuLayers } from "react-icons/lu";
import Reveal from "@/components/Reveal";

const explanationItems = [
  {
    icon: <LuCamera aria-hidden="true" size={19} />,
    title: "Quality comes first",
    body: "Resolution and lighting checks help you start with a usable image.",
  },
  {
    icon: <LuLayers aria-hidden="true" size={19} />,
    title: "See the possibilities",
    body: "Explore the top prediction alongside alternative classes and symptom notes.",
  },
  {
    icon: <LuGauge aria-hidden="true" size={19} />,
    title: "Keep the full picture",
    body: "Confidence estimates come with context, not promises.",
  },
];

/** "01 · AI diagnostics" — supplied laptop mockup with the app workspace. */
export default function DiagnosticsSection() {
  return (
    <section
      id="diagnostics"
      className="relative overflow-hidden bg-paper xl:min-h-287.5"
    >
      <div className="mx-auto w-full max-w-[1728px] px-6 pt-16 pb-16 md:px-10 xl:px-25 xl:pt-28 xl:pb-0">
        {/* Section heading */}
        <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-3 xl:gap-x-25">
          <p className="mkt-tag">
            01 / AI Diagnostics
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-10 min-[1100px]:flex-row min-[1100px]:items-start min-[1100px]:gap-[5%] xl:mt-20 min-[1728px]:gap-20">
          <Reveal className="relative w-full shrink-0 min-[1100px]:-ml-10 min-[1100px]:w-[calc(63%+40px)] xl:-ml-25 xl:w-[calc(63%+100px)] min-[1728px]:w-265">
            <Image
              src="/laptop.png"
              alt="Leafwise dashboard on a laptop showing recent leaf scans and a tomato early blight result"
              width={1243}
              height={1038}
              sizes="(min-width:1728px) 1060px, (min-width:1100px) 63vw, 100vw"
              className="h-auto w-full"
            />
          </Reveal>

          {/* Diagnostics explanation */}
          <div className="flex w-full flex-col gap-7 min-[1100px]:w-[34%] min-[1728px]:mt-[35.5px] min-[1728px]:w-131.25 min-[1728px]:shrink-0">
            <Reveal delay={140} className="flex flex-col gap-5">
              <h2 className="d64 font-display leading-[1.15] text-ink">
                Less guesswork.
                <br />
                More growing.
              </h2>
              <p className="text-[17px] leading-[1.55] text-ink/70 xl:text-[21px] xl:leading-[32.55px]">
                A focused workspace that turns one clear leaf photo into an
                understandable starting point.
              </p>
            </Reveal>

            <div className="flex flex-col gap-6">
              {explanationItems.map((item, index) => (
                <Reveal key={item.title} delay={220 + index * 110}>
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cta/10 text-cta">
                      {item.icon}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[18px] font-semibold leading-[1.4] text-ink">
                        {item.title}
                      </h3>
                      <p className="max-w-110 text-[16px] leading-[1.55] text-ink/70">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={560} className="flex flex-col items-start gap-6">
              <a
                href="#how-it-works"
                className="app-btn-primary h-11 px-5 text-[14px] font-semibold"
              >
                Explore the model
                <LuArrowUpRight aria-hidden="true" size={16} />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
