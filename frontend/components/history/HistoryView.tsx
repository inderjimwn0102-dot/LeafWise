"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/app/icons";
import { cropAsset } from "@/lib/plant-assets";
import { predictionStatus } from "@/lib/prediction-status";
import type { PredictionSummary } from "@/lib/types";

type Filter = "all" | "healthy" | "review";

const PAGE_SIZE = 8;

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

export default function HistoryView({
  initialRows,
  now,
}: {
  initialRows: PredictionSummary[];
  now: number;
}) {
  const rows = initialRows;
  const [filter, setFilter] = useState<Filter>("all");
  const [plant, setPlant] = useState("Any plant");
  const [dateRange, setDateRange] = useState("Any date");
  const [page, setPage] = useState(0);

  const plants = useMemo(
    () => ["Any plant", ...Array.from(new Set(rows.map((row) => row.plant))).sort()],
    [rows],
  );

  const filtered = useMemo(() => {
    return rows.filter((row) => {
      if (filter === "healthy" && predictionStatus(row).filter !== "healthy") return false;
      if (filter === "review" && row.condition.toLowerCase() === "healthy") return false;
      if (plant !== "Any plant" && row.plant !== plant) return false;
      if (dateRange !== "Any date") {
        const days = dateRange === "Last 7 days" ? 7 : 30;
        if (now - new Date(row.createdAt).getTime() > days * 86_400_000) return false;
      }
      return true;
    });
  }, [rows, filter, plant, dateRange, now]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice(Math.min(page, pages - 1) * PAGE_SIZE, (Math.min(page, pages - 1) + 1) * PAGE_SIZE);
  const healthy = rows.filter((row) => row.condition.toLowerCase() === "healthy").length;
  const healthyPercent = rows.length ? Math.round((healthy / rows.length) * 100) : 0;
  const cropTypes = new Set(rows.map((row) => row.plant)).size;

  const filterOptions: { value: Filter; label: string }[] = [
    { value: "all", label: "All scans" },
    { value: "healthy", label: "Healthy" },
    { value: "review", label: "Needs review" },
  ];

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="app-card p-6">
          <p className="text-[34px] font-bold leading-none tracking-[-0.04em] text-inkstrong">{rows.length}</p>
          <p className="mt-3 text-[15px] font-semibold text-inkstrong">Saved scans</p>
          <p className="mt-1 text-[12px] text-muted">Your personal observation history</p>
        </div>
        <div className="app-card p-6">
          <p className="app-text-healthy text-[34px] font-bold leading-none tracking-[-0.04em]">{healthyPercent}%</p>
          <p className="mt-3 text-[15px] font-semibold text-inkstrong">Healthy observations</p>
          <p className="mt-1 text-[12px] text-muted">A snapshot of your garden</p>
          <span className="mt-3.5 block h-1.5 w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
            <span className="app-bar-healthy block h-full rounded-full" style={{ width: `${healthyPercent}%` }} />
          </span>
        </div>
        <div className="app-card p-6">
          <p className="text-[34px] font-bold leading-none tracking-[-0.04em] text-inkstrong">{cropTypes}</p>
          <p className="mt-3 text-[15px] font-semibold text-inkstrong">Crop types scanned</p>
          <p className="mt-1 text-[12px] text-muted">From your own predictions</p>
        </div>
      </div>

      <section className="app-card mt-6 p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {filterOptions.map((item) => (
              <button
                key={item.value}
                type="button"
                className="app-chip"
                data-active={filter === item.value}
                aria-pressed={filter === item.value}
                onClick={() => {
                  setFilter(item.value);
                  setPage(0);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
            <label className="relative block min-w-0">
              <span className="sr-only">Filter by plant</span>
              <select
                className="w-full min-w-0 cursor-pointer appearance-none rounded-full border border-line bg-surface py-2.5 pl-4 pr-10 text-[14px] font-medium text-inkstrong transition hover:bg-soft focus:border-sky focus:outline-none sm:w-auto sm:min-w-[150px]"
                value={plant}
                onChange={(event) => setPlant(event.target.value)}
              >
                {plants.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
              <Icon
                name="chevron"
                size={16}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
            </label>
            <label className="relative block min-w-0">
              <span className="sr-only">Filter by date</span>
              <select
                className="w-full min-w-0 cursor-pointer appearance-none rounded-full border border-line bg-surface py-2.5 pl-4 pr-10 text-[14px] font-medium text-inkstrong transition hover:bg-soft focus:border-sky focus:outline-none sm:w-auto sm:min-w-[140px]"
                value={dateRange}
                onChange={(event) => setDateRange(event.target.value)}
              >
                {["Any date", "Last 7 days", "Last 30 days"].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
              <Icon
                name="chevron"
                size={16}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
            </label>
          </div>
        </div>

        <ul className="mt-6 space-y-3 sm:space-y-4">
          {visible.map((row) => {
            const state = predictionStatus(row);
            const confidence = Math.min(100, Math.max(0, row.confidence * 100));
            return (
              <li
                key={row.id}
                className="app-card-flat history-row group overflow-hidden"
              >
                <Link
                  href={`/predictions/${row.id}`}
                  aria-label={`Open ${row.plant} result`}
                  className="flex items-center gap-4 p-5 active:bg-soft sm:gap-5 sm:p-6"
                >
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-soft sm:h-16 sm:w-16">
                    <Image src={cropAsset(row.plant).image} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[17px] font-semibold text-inkstrong sm:text-[18px]">
                      {row.plant}
                    </span>
                    <span className="mt-0.5 block truncate text-[14px] text-muted">{row.condition}</span>
                    <span className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12px] text-muted sm:text-[13px]">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${state.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${state.barClass}`} />
                        {state.label}
                      </span>
                      <span className={`font-semibold sm:hidden ${state.textClass}`}>
                        {confidence.toFixed(1)}% confident
                      </span>
                      <span aria-hidden="true" className="sm:hidden">
                        ·
                      </span>
                      <span>{formatDate(row.createdAt)}</span>
                    </span>
                    <span className="mt-3 block h-1.5 w-full max-w-[240px] overflow-hidden rounded-full bg-line">
                      <span
                        className={`block h-full rounded-full ${state.barClass}`}
                        style={{ width: `${confidence}%` }}
                      />
                    </span>
                  </span>
                  <span className="hidden shrink-0 items-center gap-5 pl-2 sm:flex">
                    <span className="text-right">
                      <span className={`block text-[20px] font-bold leading-none ${state.textClass}`}>
                        {confidence.toFixed(1)}%
                      </span>
                      <span className="mt-1.5 block text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
                        confidence
                      </span>
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition group-hover:border-sky group-hover:text-inkstrong">
                      <Icon
                        name="arrowUpRight"
                        size={18}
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

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-[16px] font-semibold text-inkstrong">No scans to show</p>
            <p className="mt-2 text-[13px] text-muted">
              {rows.length === 0 ? "Scan a leaf to start your history." : "Try a different filter."}
            </p>
            <Link href="/predict" className="app-btn-primary mt-5 px-5 py-2.5 text-[13px]">
              Scan a leaf
            </Link>
          </div>
        )}

        {filtered.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[13px] text-muted">
            <span>
              Showing {visible.length} of {filtered.length} scans
            </span>
            <div className="flex w-full gap-2 sm:w-auto">
              <button
                type="button"
                className="app-btn-quiet flex-1 px-4 py-2.5 text-[13px] sm:flex-none"
                disabled={page === 0}
                onClick={() => setPage((value) => Math.max(0, value - 1))}
              >
                Previous
              </button>
              <button
                type="button"
                className="app-btn-quiet flex-1 px-4 py-2.5 text-[13px] sm:flex-none"
                disabled={page >= pages - 1}
                onClick={() => setPage((value) => Math.min(pages - 1, value + 1))}
              >
                Next <Icon name="arrowRight" size={15} />
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="app-card mt-6 px-5 py-4 text-[13px] leading-6 text-muted sm:px-6 sm:py-5">
        <strong className="text-inkstrong">A record of possibilities, not diagnoses.</strong> Confidence describes
        how closely a photo matches the model&apos;s learned classes. Review changes over time and seek expert
        advice when needed.
      </p>
    </>
  );
}
