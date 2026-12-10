import Image from "next/image";
import Link from "next/link";
import { LuCamera, LuHistory, LuShieldCheck } from "react-icons/lu";
import Brand from "@/components/Brand";

const panelFeatures = [
  { icon: LuCamera, label: "One clear leaf photo in — top-3 matches out" },
  { icon: LuHistory, label: "A private history of every scan you make" },
  { icon: LuShieldCheck, label: "Guidance for learning, never a treatment order" },
];

/**
 * Auth shell. Sign-in, sign-up and password recovery share this split layout
 * on the main domain; the app subdomain redirects auth pages back here.
 * The left panel carries the supplied countryside illustration
 * (`/auth-page.webp`): wordmark over the sky, and the tagline, feature list
 * and disclaimer grouped in a frosted glass card so text never sits
 * directly on the artwork. On small screens the same image becomes a
 * banner above the form card on the app canvas ground.
 */
export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="grid min-h-screen bg-canvas lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      {/* Image panel (desktop) */}
      <aside className="relative hidden overflow-hidden bg-night lg:block">
        <Image
          src="/auth-page.webp"
          alt="Illustrated countryside road with a small farm shop, golden fields and autumn trees"
          fill
          priority
          sizes="(min-width: 1024px) 48vw, 100vw"
          className="object-cover object-[center_62%]"
        />
        {/* Edge gradients only — legibility for the wordmark (top) and the
            glass card zone (bottom); the middle of the artwork stays clean. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-night/45 via-transparent to-night/55"
        />
        <div className="relative flex h-full flex-col justify-between p-10 xl:p-14">
          <div className="flex items-start justify-between gap-4">
            <Link
              href="/"
              className="font-display text-[32px] leading-none text-paper drop-shadow-[0_2px_10px_rgba(8,32,51,0.55)] transition-opacity duration-200 hover:opacity-80"
            >
              <Brand />
            </Link>
            <span className="inline-flex shrink-0 items-center rounded-full border border-white/35 bg-white/15 px-3.5 py-1.5 text-[12px] font-semibold leading-[18px] text-paper backdrop-blur-md">
              Academic project · Plant Village
            </span>
          </div>

          {/* Frosted content card */}
          <div className="max-w-[520px] rounded-[28px] border border-white/25 bg-night/45 p-7 text-paper shadow-[0_24px_50px_-24px_rgba(8,32,51,0.7)] backdrop-blur-md xl:p-8">
            <p className="font-display text-[clamp(30px,3vw,44px)] leading-[1.15]">
              A little clarity. A healthier harvest.
            </p>
            <p className="mt-4 max-w-[440px] text-[15px] leading-7 text-paper/85">
              Upload a leaf photo and explore the matches the model sees —
              then keep every observation in one place.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {panelFeatures.map((feature) => (
                <li key={feature.label} className="flex items-center gap-3 text-[14px] leading-5 text-paper/90">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <feature.icon aria-hidden="true" size={15} />
                  </span>
                  {feature.label}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/20 pt-4 text-[12px] leading-5 text-paper/70">
              38 classes · 14 crops. AI-assisted estimates only — confirm
              important decisions with an agricultural professional.
            </p>
          </div>
        </div>
      </aside>

      {/* Form side */}
      <section className="flex items-center justify-center px-4 py-10 sm:px-10 lg:px-16">
        <div className="flex w-full max-w-[440px] flex-col">
          {/* Image banner + wordmark (mobile / tablet) */}
          <div className="relative mb-6 h-44 w-full overflow-hidden rounded-3xl shadow-[0_18px_40px_-24px_rgba(16,52,59,0.45)] sm:h-52 lg:hidden">
            <Image
              src="/auth-page.webp"
              alt="Illustrated countryside road with a small farm shop, golden fields and autumn trees"
              fill
              priority
              sizes="(max-width: 640px) 100vw, 440px"
              className="object-cover object-[center_58%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-night/70 via-night/15 to-transparent"
            />
            <Link
              href="/"
              className="absolute bottom-4 left-5 font-display text-[26px] leading-none text-paper drop-shadow-[0_2px_8px_rgba(8,32,51,0.55)] transition-opacity duration-200 hover:opacity-80"
            >
              <Brand />
            </Link>
            <span className="absolute right-4 bottom-4 hidden rounded-full border border-white/35 bg-white/15 px-3 py-1 text-[11px] font-semibold text-paper backdrop-blur-md sm:inline-flex">
              38 classes · 14 crops
            </span>
          </div>
          {children}
        </div>
      </section>
    </main>
  );
}
