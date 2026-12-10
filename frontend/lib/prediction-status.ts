import type { PredictionSummary } from "@/lib/types";

/**
 * The single semantic status mapping for a prediction, shared by Dashboard,
 * History and the featured card so colours/labels can never drift apart:
 *
 *   healthy condition        -> Healthy          (green)
 *   high confidence          -> High confidence  (green)
 *   review_recommended       -> Needs review     (amber)
 *   uncertain                -> Uncertain        (red)
 *
 * Each entry carries the semantic badge class, the dot/bar fill class, the
 * readable text class and the raw token for SVG strokes — all defined from
 * the `--color-healthy / --color-amber / --color-uncertain` tokens in
 * globals.css, with dark-mode lifts handled there.
 */
export type PredictionStatusFilter = "healthy" | "high" | "review" | "uncertain";

export type PredictionStatus = {
  label: string;
  filter: PredictionStatusFilter;
  badge: string;
  barClass: string;
  textClass: string;
  tone: string;
};

export function predictionStatus(
  row: Pick<PredictionSummary, "condition" | "confidenceState">,
): PredictionStatus {
  if (row.condition.toLowerCase() === "healthy") {
    return {
      label: "Healthy",
      filter: "healthy",
      badge: "app-badge-healthy",
      barClass: "app-bar-healthy",
      textClass: "app-text-healthy",
      tone: "var(--color-healthy)",
    };
  }
  if (row.confidenceState === "high") {
    return {
      label: "High confidence",
      filter: "high",
      badge: "app-badge-high",
      barClass: "app-bar-high",
      textClass: "app-text-high",
      tone: "var(--color-healthy)",
    };
  }
  if (row.confidenceState === "review_recommended") {
    return {
      label: "Needs review",
      filter: "review",
      badge: "app-badge-review",
      barClass: "app-bar-review",
      textClass: "app-text-review",
      tone: "var(--color-amber)",
    };
  }
  return {
    label: "Uncertain",
    filter: "uncertain",
    badge: "app-badge-uncertain",
    barClass: "app-bar-uncertain",
    textClass: "app-text-uncertain",
    tone: "var(--color-uncertain)",
  };
}
