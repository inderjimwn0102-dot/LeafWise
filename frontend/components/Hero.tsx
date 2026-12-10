import Image from "next/image";
import UploadPill from "./UploadPill";
import { heroBg } from "@/lib/assets";

/**
 * "Hero & navigation" (Figma 1:32) — 1728×1300.
 * At xl the three blocks sit at their exact Figma coordinates;
 * below xl they flow in the same order with reduced spacing.
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-svh overflow-hidden bg-ink xl:h-[100svh] xl:min-h-[880px]"
    >
      <Image
        src={heroBg}
        alt=""
        fill
        quality={100}
        priority
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-center"
      />

      {/* Hero introduction */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-col items-center gap-6 px-6 pt-40 pb-10 text-center xl:absolute xl:top-[174px] xl:left-1/2 xl:w-[1120px] xl:-translate-x-1/2 xl:pt-0 xl:pb-0">
        <p
          className="mkt-hero-in max-w-full rounded-[30px] bg-white/[0.13] px-5 py-[9px] text-[12px] leading-[18px] tracking-[1.2px] text-paper sm:text-[13px] sm:leading-[19.5px] sm:tracking-[1.8px]"
          style={{ animationDelay: "60ms" }}
        >
          EFFICIENTNETB3 • 38 PLANT &amp; DISEASE CLASSES
        </p>

        <h1
          className="mkt-hero-in d96 font-display leading-[1.1] text-paper"
          style={{ animationDelay: "160ms" }}
        >
          Identify plant diseases
          <br />
          in seconds.
        </h1>

        <p
          className="mkt-hero-in max-w-[657px] text-[17px] leading-[1.5] text-paper xl:text-[21px] xl:leading-[31.5px]"
          style={{ animationDelay: "280ms" }}
        >
          A little clarity. A healthier harvest. Upload a leaf photo and explore
          <br className="hidden xl:block" /> AI-powered insights for the plants
          you care about.
        </p>

        <div className="mkt-hero-in w-full max-w-126" style={{ animationDelay: "400ms" }}>
          <UploadPill id="hero-upload" />
        </div>

        <p
          className="mkt-hero-in text-[13px] leading-[19.5px] text-paper"
          style={{ animationDelay: "500ms" }}
        >
          JPG or PNG&nbsp;&nbsp;·&nbsp;&nbsp;One leaf at a time&nbsp;&nbsp;·&nbsp;&nbsp;No
          account needed to try
        </p>
      </div>
    </section>
  );
}
