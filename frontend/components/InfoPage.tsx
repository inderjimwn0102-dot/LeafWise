import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

/**
 * Shared shell for static marketing info pages (Privacy, Accessibility,
 * Legal, Terms, About, Technology, Responsible Use, Roadmap). Uses the app
 * register (AppShell/App primitives): cool canvas ground, white surface
 * cards with a hairline border, inkstrong headings — so marketing pages and
 * the app feel like one product. The serif wordmark in the nav and the
 * footer artwork keep the Leafwise identity.
 */
export default function InfoPage({
  tag,
  title,
  intro,
  children,
}: {
  tag: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main className="bg-canvas text-inkstrong">
      <div className="mx-auto w-full max-w-[1100px] px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <Reveal>
          <p className="app-eyebrow uppercase tracking-[0.08em]">{tag}</p>
          <h1 className="mt-3 text-[30px] font-bold leading-[1.15] tracking-[-0.03em] text-inkstrong sm:text-[40px]">
            {title}
          </h1>
          <p className="mt-4 max-w-[720px] text-[16px] leading-7 text-muted sm:text-[17px]">
            {intro}
          </p>
        </Reveal>
        {children}
      </div>
    </main>
  );
}

/** One headed white content card inside an InfoPage (app-card register). */
export function InfoSection({
  title,
  children,
  delay = 0,
  id,
}: {
  title: string;
  children: ReactNode;
  delay?: number;
  /** Optional anchor id (e.g. /technology#model from the footer). */
  id?: string;
}) {
  return (
    <Reveal delay={delay} className="mt-5 sm:mt-6">
      <section id={id} className="app-card app-lift scroll-mt-24 p-5 sm:p-7">
        <h2 className="text-[19px] font-bold leading-snug tracking-[-0.01em] text-inkstrong sm:text-[20px]">
          {title}
        </h2>
        <div className="mt-3 space-y-3 text-[15px] leading-7 text-inkstrong/80 [&_a:not(.app-btn-primary):not(.app-btn-quiet):not(.app-btn-dark)]:font-semibold [&_a:not(.app-btn-primary):not(.app-btn-quiet):not(.app-btn-dark)]:text-inkstrong [&_a:not(.app-btn-primary):not(.app-btn-quiet):not(.app-btn-dark)]:underline [&_a:not(.app-btn-primary):not(.app-btn-quiet):not(.app-btn-dark)]:underline-offset-4 [&_a:not(.app-btn-primary):not(.app-btn-quiet):not(.app-btn-dark):hover]:text-cta [&_strong]:text-inkstrong">
          {children}
        </div>
      </section>
    </Reveal>
  );
}
