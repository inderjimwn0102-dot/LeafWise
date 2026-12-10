"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import Reveal from "@/components/Reveal";
import { classesBg } from "@/lib/assets";
import { cropAsset } from "@/lib/plant-assets";

type CropCard = {
  name: string;
  count: string;
  classes: number;
  breakdown: string;
  examples: string;
  /** The plant's name as used in the app's assets. */
  plant: string;
};

const cards: CropCard[] = [
  {
    name: "Tomato",
    count: "10 classes",
    classes: 10,
    breakdown: "9 disease classes + healthy",
    examples: "Early blight, late blight, leaf mold and more.",
    plant: "Tomato",
  },
  {
    name: "Apple",
    count: "04 classes",
    classes: 4,
    breakdown: "3 disease classes + healthy",
    examples: "Scab, black rot and cedar apple rust.",
    plant: "Apple",
  },
  {
    name: "Corn / Maize",
    count: "04 classes",
    classes: 4,
    breakdown: "3 disease classes + healthy",
    examples: "Leaf spot, common rust and northern blight.",
    plant: "Corn (maize)",
  },
  {
    name: "Potato",
    count: "03 classes",
    classes: 3,
    breakdown: "2 disease classes + healthy",
    examples: "Early blight and late blight.",
    plant: "Potato",
  },
  {
    name: "Grape",
    count: "04 classes",
    classes: 4,
    breakdown: "3 disease classes + healthy",
    examples: "Black rot, black measles and leaf blight.",
    plant: "Grape",
  },
  {
    name: "Pepper",
    count: "02 classes",
    classes: 2,
    breakdown: "1 disease class + healthy",
    examples: "Bacterial spot and healthy bell pepper.",
    plant: "Pepper, bell",
  },
];

/** Cards shown in the single row; arrows page through the featured crops. */
const PAGE_SIZE = 3;
const PAGE_COUNT = Math.ceil(cards.length / PAGE_SIZE);

function CropCardView({ card }: { card: CropCard }) {
  const asset = cropAsset(card.plant);
  return (
    <article className="mkt-card group flex h-full min-w-0 flex-col gap-3.5 p-6 xl:px-7 xl:py-6">
      {/* Same crop photo + category badge as the app Classes gallery. The
          supplied photos have wide white margins baked in, so the subject is
          scaled up to fill the frame instead of floating in empty space. */}
      <div className="relative h-42.5 w-full overflow-hidden rounded-2xl bg-soft sm:h-47.5">
        <Image
          src={asset.image}
          alt={`${card.name} crop`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 100vw, 420px"
          className="scale-[1.4] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.48]"
        />
        <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] text-forest">
          {asset.category.toUpperCase()}
        </span>
      </div>

      <div className="flex items-baseline justify-between gap-5">
        <h3 className="font-display text-[31px] leading-[35.65px] text-ink">
          {card.name}
        </h3>
        <p className="shrink-0 text-[14px] leading-5 text-ink/60">{card.count}</p>
      </div>
      <p className="text-[15px] leading-[22.5px] text-ink">{card.breakdown}</p>
      <p className="text-[15px] leading-[22.5px] text-ink/70">{card.examples}</p>
      <p className="text-[11px] leading-[16.5px] whitespace-nowrap text-ink/50">
        INPUT: 224 × 224 RGB
      </p>

      <div className="mt-auto flex flex-col gap-3.5 pt-1">
        <div className="h-2 w-full overflow-hidden rounded-[10px] bg-ink/8">
          <div
            className="app-bar-healthy h-full rounded-[10px]"
            style={{ width: `${(card.classes / 38) * 100}%` }}
          />
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-[11px] leading-[16.5px] text-ink/60">
            {card.classes} of 38 supported classes
          </p>
          <Link
            href="/supported-plants"
            className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-ink transition-colors duration-200 hover:text-cta"
          >
            View classes
            <LuArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

/** "03 · Supported classes" — one row of three featured crop cards, paged by the arrows. */
export default function ClassesSection() {
  const [page, setPage] = useState(0);
  const step = (delta: number) =>
    setPage((current) => (current + delta + PAGE_COUNT) % PAGE_COUNT);
  const visible = cards.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section id="classes" className="relative overflow-hidden bg-paper">
      {/* Background illustration — anchored to the section's bottom edge and
          faded into the white ground at the top, so it reads as one soft
          landscape band behind the cards instead of a clipped strip. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 aspect-[43/24]"
      >
        <Image
          src={classesBg}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-paper to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1728px] px-6 pt-16 pb-16 md:px-10 xl:px-[116px] xl:pt-[100px] xl:pb-[110px]">
        {/* Coverage heading */}
        <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between xl:gap-[60px]">
          <Reveal className="flex flex-col gap-5">
            <p className="mkt-tag">
              03 / Supported Classes
            </p>
            <h2 className="d62 font-display leading-[1.15] text-ink">
              Know what’s in your garden.
            </h2>
            <p className="text-[18px] leading-[1.5] text-ink/70 xl:text-[20px] xl:leading-[30px]">
              38 healthy and disease classes across 14 crop types. Use the
              arrows to browse the featured crops.
            </p>
          </Reveal>
          {/* Card row navigation */}
          <div className="flex items-center gap-5">
            <p className="text-[14px] leading-[21px] text-ink/60" aria-live="polite">
              {String(page + 1).padStart(2, "0")}—{String(PAGE_COUNT).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous crop cards"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors duration-200 hover:bg-cta/10 hover:text-cta"
              >
                <LuArrowLeft aria-hidden="true" size={20} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next crop cards"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors duration-200 hover:bg-cta/10 hover:text-cta"
              >
                <LuArrowRight aria-hidden="true" size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* One row of three featured crop cards */}
        <Reveal className="mt-10 xl:mt-[40px]">
          <div
            key={page}
            className="mkt-page-in grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visible.map((card) => (
              <CropCardView key={card.name} card={card} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
