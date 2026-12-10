import { connection } from "next/server";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import InfoPage from "@/components/InfoPage";
import Reveal from "@/components/Reveal";
import { serverApi } from "@/lib/api-server";
import { cropAsset, type CropCategory } from "@/lib/plant-assets";
import type { DiseaseInformation } from "@/lib/types";

export const metadata: Metadata = {
  title: "Supported plants · Leafwise",
  description: "All 38 plant and condition classes supported by the Leafwise classifier.",
};

export const instant = false;

const CATEGORY_LABEL: Record<CropCategory, string> = {
  Fruit: "FRUIT",
  Vegetable: "VEGETABLE",
  "Field crop": "FIELD CROP",
};

function groupByPlant(diseases: DiseaseInformation[]): Map<string, string[]> {
  const groups = new Map<string, string[]>();
  for (const disease of diseases) {
    const list = groups.get(disease.plant) ?? [];
    list.push(disease.condition);
    groups.set(disease.plant, list);
  }
  return groups;
}

export default async function SupportedPlantsPage() {
  await connection();
  let diseases: DiseaseInformation[] = [];
  let errorMessage: string | null = null;
  try {
    const response = await serverApi.listDiseases();
    diseases = response.diseases;
  } catch {
    errorMessage = "The supported-class list is temporarily unavailable.";
  }

  const groups = groupByPlant(diseases);

  return (
    <InfoPage
      tag="Model coverage"
      title="Supported plants & conditions"
      intro={`The classifier recognizes ${diseases.length || 38} Plant Village classes across ${groups.size || 14} crops, including healthy leaves. This list is served by the same labels file used to train the model.`}
    >
      {errorMessage ? (
        <p role="alert" className="app-alert-error mt-8 rounded-2xl px-5 py-4 text-[14px]">
          {errorMessage}
        </p>
      ) : (
        <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from(groups.entries()).map(([plant, conditions], index) => {
            const asset = cropAsset(plant);
            return (
              <Reveal key={plant} delay={(index % 3) * 80} className="h-full">
                {/* Same photo card register as the app Classes gallery and the
                    home Supported Classes cards: crop photo, category badge,
                    then the class list below. */}
                <article className="app-card-flat app-lift group flex h-full flex-col overflow-hidden">
                  <div className="relative h-[150px] w-full shrink-0 bg-soft sm:h-[160px]">
                    <Image
                      src={asset.image}
                      alt={`${plant} crop`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] text-forest">
                      {CATEGORY_LABEL[asset.category]}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h2 className="text-[17px] font-bold leading-snug text-inkstrong">{plant}</h2>
                      <span className="shrink-0 text-[12px] font-medium text-muted">
                        {conditions.length} {conditions.length === 1 ? "class" : "classes"}
                      </span>
                    </div>
                    <ul className="flex flex-wrap gap-1.5">
                      {conditions.map((condition) => (
                        <li
                          key={condition}
                          className={`rounded-full px-2.5 py-1 text-[12px] leading-[16px] ${
                            condition.toLowerCase() === "healthy"
                              ? "app-badge-healthy font-semibold"
                              : "border border-line bg-surface text-inkstrong/80"
                          }`}
                        >
                          {condition}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      )}

      <Reveal className="mt-6">
        <section className="app-card app-lift flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="max-w-[560px]">
            <h2 className="text-[17px] font-bold leading-snug text-inkstrong">
              Not sure your leaf is covered?
            </h2>
            <p className="mt-1.5 text-[14px] leading-6 text-muted">
              These classes come from a controlled research dataset — real field
              photos can reduce accuracy. See{" "}
              <Link
                href="/responsible-use"
                className="font-semibold text-inkstrong underline underline-offset-4 hover:text-cta"
              >
                Responsible use
              </Link>{" "}
              before acting on a result.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/signup?next=/predict"
              className="app-btn-primary h-11 px-5 text-[14px] font-semibold"
            >
              Start scanning <LuArrowRight aria-hidden="true" size={15} />
            </Link>
            <Link
              href="/responsible-use"
              className="app-btn-quiet h-11 px-5 text-[14px] font-semibold"
            >
              Responsible use
            </Link>
          </div>
        </section>
      </Reveal>
    </InfoPage>
  );
}
