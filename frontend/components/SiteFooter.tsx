import Image from "next/image";
import Link from "next/link";
import { LuArrowUp, LuArrowUpRight } from "react-icons/lu";
import Brand from "@/components/Brand";
import { footerBg } from "@/lib/assets";

/**
 * Footer link map — every destination is a real page/anchor:
 * - Scan a leaf lands on the app scanner after sign-up (`next=/predict`).
 * - Photo Guide is the in-app guide (`next=/photo-guide` after sign-in).
 * - Stack links deep-link to their cards on /technology (#stack-*),
 *   and "Technology & model" to the model section (#model).
 */
const linkColumns = [
  {
    heading: "PRODUCT",
    links: [
      { label: "Scan a leaf", href: "/signup?next=/predict" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Supported plants", href: "/supported-plants" },
      { label: "Roadmap & changelog", href: "/roadmap" },
    ],
  },
  {
    heading: "GUIDANCE",
    links: [
      { label: "Photo Guide", href: "/login?next=/photo-guide" },
      { label: "Responsible Use", href: "/responsible-use" },
      { label: "Technology & model", href: "/technology#model" },
      { label: "About Leafwise", href: "/about" },
    ],
  },
  {
    heading: "STACK",
    links: [
      { label: "Next.js", href: "/technology#stack-nextjs" },
      { label: "FastAPI", href: "/technology#stack-fastapi" },
      { label: "TensorFlow", href: "/technology#stack-tensorflow" },
      { label: "Supabase", href: "/technology#stack-supabase" },
    ],
  },
  {
    heading: "LEGAL",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms-of-use" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Legal hub", href: "/legal" },
    ],
  },
];

/** "08 · Project footer" — soil artwork, brand block, link grid, legal bar. */
export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-soil-dark text-paper">
      {/* Full-height artwork layers (no fixed-height seam partway down). */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={footerBg}
          alt=""
          fill
          sizes="100vw"
          aria-hidden="true"
          className="object-cover object-center"
        />
      </div>
      

      <div className="relative mx-auto w-full max-w-[1728px] px-6 pt-14 pb-8 md:px-10 xl:px-[116px] xl:pt-20 xl:pb-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,2fr)] xl:gap-[90px]">
          {/* Brand block */}
          <div className="flex max-w-[440px] flex-col gap-5">
            <Link
              href="/"
              className="w-fit font-display text-[36px] leading-[1.1] text-paper transition-opacity duration-200 hover:opacity-80"
            >
              <Brand />
            </Link>
            <p className="font-display text-[22px] leading-[1.35] text-paper">
              A little clarity. A healthier harvest.
            </p>
            <p className="text-[15px] leading-[1.65] text-paper/75">
              AI-powered plant insights for guidance and learning. Not a
              substitute for a qualified agricultural professional.
            </p>
          </div>

          {/* Link columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
            {linkColumns.map((column) => (
              <div key={column.heading} className="flex flex-col gap-4">
                <h3 className="text-[12px] font-bold leading-[18px] tracking-[0.14em] text-paper/55">
                  {column.heading}
                </h3>
                <ul className="flex list-none flex-col gap-3 p-0">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-[15px] leading-[22px] text-paper/85 transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                        <LuArrowUpRight
                          aria-hidden="true"
                          size={14}
                          className="-translate-y-0.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-70"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 h-px w-full bg-paper/25" />

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-6 text-[13px] leading-[20px] text-paper/80">
          <p>© 2026 Leafwise · Grow with care.</p>
          <div className="flex items-center gap-5">
            <span className="hidden text-paper/60 sm:inline">Built for healthier observations</span>
            <Link
              href="#top"
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 font-semibold text-paper/85 transition-colors duration-200 hover:text-white"
            >
              Back to top
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-paper/35 transition-colors duration-200 group-hover:bg-white/10">
                <LuArrowUp aria-hidden="true" size={15} />
              </span>
            </Link>
          </div>
        </div>

        {/* Giant wordmark — gradient fade, purely decorative */}
        <p
          aria-hidden="true"
          className="mt-10 bg-gradient-to-b from-paper/15 to-paper/0 bg-clip-text text-center font-display text-[clamp(58px,11vw,170px)] leading-[0.95] text-transparent select-none"
        >
          leafwise
        </p>
      </div>
    </footer>
  );
}
