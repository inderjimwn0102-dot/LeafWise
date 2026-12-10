import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/app/icons";
import { cropAsset } from "@/lib/plant-assets";
import { predictionStatus } from "@/lib/prediction-status";
import { farmIllustration } from "@/lib/assets";
import type { PredictionSummary } from "@/lib/types";

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function OverviewCard({ rows }: { rows: PredictionSummary[] }) {
  const healthy = rows.filter((row) => row.condition.toLowerCase() === "healthy").length;
  const percentage = rows.length ? Math.round((healthy / rows.length) * 100) : 0;
  const actions = [
    { href: "/predict", label: "Scan", icon: "focus" as const },
    { href: "/predict", label: "Analyze", icon: "layers" as const },
    { href: "/history", label: "History", icon: "history" as const },
    { href: "/settings", label: "More", icon: "more" as const },
  ];

  return (
    <section className="app-card flex min-h-[260px] flex-col p-5 sm:min-h-[300px] sm:p-7" aria-labelledby="overview-heading">
      <h2 id="overview-heading" className="text-[20px] font-bold tracking-[-0.02em] text-inkstrong">
        Overview
      </h2>
      <div className="mt-9 flex flex-wrap items-end gap-3">
        <p className="text-[40px] font-bold leading-none tracking-[-0.04em] text-inkstrong">
          {rows.length} <span className="text-[24px]">Scans</span>
        </p>
        {rows.length > 0 && (
          <span className="app-badge-healthy rounded-full px-3 py-1.5 text-[12px] font-bold">
            +{percentage}% Healthy
          </span>
        )}
      </div>
      <div className="mt-auto grid grid-cols-4 gap-2 pt-8">
        {actions.map((action) => (
          <Link key={action.label} href={action.href} className="group flex flex-col items-center gap-2 text-center">
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-soft text-inkstrong transition group-hover:bg-line/70">
              <Icon name={action.icon} size={21} />
            </span>
            <span className="text-[13px] font-medium text-inkstrong">{action.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function PhotoGuideBanner() {
  return (
    <section
      className="relative overflow-hidden rounded-2xl"
      style={{ background: "var(--color-sky)" }}
      aria-labelledby="guide-heading"
    >
      {/* The foliage artwork is a frame with a clean white centre — use it
          full-bleed over the original sky colour (multiply turns the white
          centre into sky) and place the text in that empty centre. */}
      <Image
        src="/images/botanical-foliage.webp"
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 400px"
        className="object-cover object-center mix-blend-multiply"
      />
      <div className="relative z-10 flex min-h-[260px] flex-col items-center justify-center px-6 py-8 text-center sm:min-h-[300px] sm:px-10">
        <h2
          id="guide-heading"
          className="text-balance text-[26px] font-bold leading-tight tracking-[-0.025em] text-forest"
        >
          Leaf Photo Guide
        </h2>
        <p className="mt-3 max-w-[280px] text-balance text-[15px] leading-6 text-forest/85">
          Ensure accurate results with clear photos.
        </p>
        <Link
          href="/photo-guide"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-bold text-forest transition hover:bg-white/90"
        >
          Learn More <Icon name="arrowRight" size={16} />
        </Link>
      </div>
    </section>
  );
}

function RecentScans({ rows }: { rows: PredictionSummary[] }) {
  const recent = rows.slice(0, 3);

  return (
    <section className="app-card p-4 sm:p-6" aria-labelledby="recent-heading">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="recent-heading" className="text-[20px] font-bold tracking-[-0.02em] text-inkstrong">
            Recent Leaf Scans
          </h2>
          <p className="mt-1 text-[13px] text-muted">Your latest completed predictions</p>
        </div>
        {rows.length > 0 && (
          <Link
            href="/history"
            className="app-btn-quiet group px-4 py-2.5 text-[13px] font-semibold"
          >
            View all history
            <Icon name="arrowRight" size={15} className="transition group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>

      {recent.length > 0 ? (
        <ul className="mt-5 space-y-3">
          {recent.map((row) => {
            const status = predictionStatus(row);
            const confidence = Math.min(100, Math.max(0, row.confidence * 100));
            return (
              <li key={row.id} className="app-card-flat history-row group overflow-hidden">
                <Link
                  href={`/predictions/${row.id}`}
                  aria-label={`Open ${row.plant} result`}
                  className="flex items-center gap-3.5 p-4 active:bg-soft sm:gap-4 sm:p-5"
                >
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-soft sm:h-14 sm:w-14">
                    <Image src={cropAsset(row.plant).image} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[16px] font-semibold text-inkstrong sm:text-[17px]">
                      {row.plant}
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] text-muted sm:text-[14px]">
                      {row.condition}
                    </span>
                    <span className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12px] text-muted">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${status.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${status.barClass}`} />
                        {status.label}
                      </span>
                      <span className={`font-semibold sm:hidden ${status.textClass}`}>
                        {confidence.toFixed(1)}% confident
                      </span>
                      <span aria-hidden="true" className="sm:hidden">
                        ·
                      </span>
                      <span>{formatDate(row.createdAt)}</span>
                    </span>
                    <span className="mt-2.5 block h-1.5 w-full max-w-[200px] overflow-hidden rounded-full bg-line">
                      <span
                        className={`block h-full rounded-full ${status.barClass}`}
                        style={{ width: `${confidence}%` }}
                      />
                    </span>
                  </span>
                  <span className="hidden shrink-0 items-center gap-4 pl-2 sm:flex">
                    <span className="text-right">
                      <span className={`block text-[18px] font-bold leading-none ${status.textClass}`}>
                        {confidence.toFixed(1)}%
                      </span>
                      <span className="mt-1.5 block text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
                        confidence
                      </span>
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-soft text-muted transition group-hover:bg-forest group-hover:text-white">
                      <Icon
                        name="arrowUpRight"
                        size={17}
                        className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </span>
                  <Icon name="arrowRight" size={18} className="shrink-0 text-muted sm:hidden" />
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="py-10 text-center">
          <p className="text-[15px] font-semibold text-inkstrong">No scans yet</p>
          <p className="mt-1 text-[13px] text-muted">Your completed predictions will appear here.</p>
          <Link href="/predict" className="app-btn-primary mt-5 px-5 py-2.5 text-[13px]">
            Scan your first leaf
          </Link>
        </div>
      )}

      {rows.length > 4 && (
        <p className="mt-4 text-center text-[12px] text-muted">
          Showing 4 of {rows.length} scans — the rest are in your{" "}
          <Link href="/history" className="font-semibold text-inkstrong underline-offset-2 hover:underline">
            History
          </Link>
        </p>
      )}
    </section>
  );
}

function FeaturedDetection({ rows }: { rows: PredictionSummary[] }) {
  const featured = rows[0];
  const status = featured ? predictionStatus(featured) : null;
  const confidence = featured
    ? Math.min(100, Math.max(0, featured.confidence * 100))
    : 0;

  return (
    <section
      className="relative flex flex-col overflow-hidden rounded-2xl"
      style={{ background: "var(--app-fill)" }}
      aria-label="Featured detection"
    >
      {/* Proper image band on top at every size — no overlay, no hover zoom. */}
      <div className="relative h-44 shrink-0 sm:h-[220px] xl:h-[230px]">
        <Image
          src={farmIllustration}
          alt="Illustration of a healthy farm landscape"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 400px"
          className="object-cover object-[center_60%]"
        />
      </div>

      {featured && status && (
        <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-3 p-4 sm:p-5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold shadow-sm ring-1 ring-black/5 ${status.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${status.barClass}`} />
            {status.label}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-inkstrong shadow-sm ring-1 ring-black/5">
            <Icon name="history" size={13} />
            {formatDate(featured.createdAt)}
          </span>
        </div>
      )}

      <div className="relative flex flex-1 flex-col p-5 text-white sm:p-6">
        {featured && status ? (
          <>
            <div className="flex items-start gap-4">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white/10 ring-1 ring-white/25 sm:h-16 sm:w-16">
                <Image
                  src={cropAsset(featured.plant).image}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </span>
              <div className="min-w-0 flex-1">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">
                  <Icon name="sparkle" size={13} className="text-lime" />
                  Latest detection
                </p>
                <h2 className="mt-2 text-[22px] font-bold leading-tight tracking-[-0.025em] sm:text-[25px]">
                  {featured.plant} — {featured.condition}
                </h2>
                <p className="mt-1.5 text-[13px] text-white/65">{featured.modelVersion}</p>
              </div>
            </div>

            <div className="mt-auto pt-6">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[13px] font-semibold text-white/70">Confidence</p>
                <p className="text-[20px] font-bold leading-none">
                  {confidence.toFixed(1)}%
                  <span className="ml-1.5 text-[13px] font-semibold text-white/60">match</span>
                </p>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className={`h-full rounded-full ${status.barClass}`}
                  style={{ width: `${confidence}%` }}
                />
              </div>
              <p className="mt-2.5 text-[12px] text-white/55">AI-assisted estimate only</p>

              <div className="mt-5 flex flex-col gap-2.5">
                <Link href="/predict" className="app-btn-primary w-full px-6 py-3.5 text-[15px]">
                  Scan New Leaf <Icon name="arrowRight" size={17} />
                </Link>
                <Link
                  href={`/predictions/${featured.id}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-inkstrong transition hover:bg-white/90"
                >
                  View result <Icon name="arrowUpRight" size={16} />
                </Link>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25 sm:h-16 sm:w-16">
                <Icon name="leaf" size={26} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">
                  <Icon name="sparkle" size={13} className="text-lime" />
                  Get started
                </p>
                <h2 className="mt-2 text-[22px] font-bold leading-tight tracking-[-0.025em] sm:text-[25px]">
                  Your next discovery starts here
                </h2>
                <p className="mt-2 text-[14px] leading-6 text-white/75">
                  Scan a leaf to see its most likely plant and condition, with a confidence
                  estimate.
                </p>
              </div>
            </div>
            <div className="mt-auto pt-6">
              <Link href="/predict" className="app-btn-primary w-full px-6 py-3.5 text-[15px]">
                Scan New Leaf <Icon name="arrowRight" size={17} />
              </Link>
              <p className="mt-3.5 text-center text-[12px] text-white/55">
                AI-assisted estimate only
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default function Dashboard({ rows, error }: { rows: PredictionSummary[]; error: string | null }) {
  return (
    <>
      {error && (
        <p role="alert" className="app-alert-error mb-6 rounded-xl px-5 py-3 text-[14px]">
          {error}
        </p>
      )}
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="min-w-0 space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <OverviewCard rows={rows} />
            <PhotoGuideBanner />
          </div>
          <RecentScans rows={rows} />
        </div>
        <FeaturedDetection rows={rows} />
      </div>
    </>
  );
}
