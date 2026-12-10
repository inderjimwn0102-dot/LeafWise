import type { ConfidenceState } from "@/lib/types";

const labels: Record<ConfidenceState, string> = {
  high: "High confidence",
  review_recommended: "Review recommended",
  uncertain: "Uncertain",
};

const styles: Record<ConfidenceState, { className: string; dotClass: string }> = {
  high: { className: "app-badge-high", dotClass: "app-bar-high" },
  review_recommended: { className: "app-badge-review", dotClass: "app-bar-review" },
  uncertain: { className: "app-badge-uncertain", dotClass: "app-bar-uncertain" },
};

export default function ConfidenceBadge({ state }: { state: ConfidenceState }) {
  const style = styles[state];
  return (
    <span
      className={`${style.className} inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-semibold`}
    >
      <span className={`h-2 w-2 rounded-full ${style.dotClass}`} />
      {labels[state]}
    </span>
  );
}
