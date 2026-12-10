import { LuArrowUpRight, LuImageUp } from "react-icons/lu";

type UploadPillProps = {
  /** Unique id — pairs the hidden file input with its labels. */
  id: string;
  className?: string;
};

/**
 * Leaf-upload control in the reference site's email-pill pattern: white pill,
 * bone icon medallion, warm ink text, and an orange CTA pill. Both labels
 * open the same hidden file input, so it works without JS. Stacks on small
 * screens and becomes a single pill from `sm` upward.
 */
export default function UploadPill({ id, className = "" }: UploadPillProps) {
  return (
    <div
      className={`flex w-full max-w-126 flex-col gap-2 rounded-[24px] bg-paper p-[6px] shadow-[0_18px_36px_-18px_rgba(6,26,43,0.30)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_44px_-18px_rgba(6,26,43,0.38)] sm:flex-row sm:items-center sm:gap-1 sm:rounded-[40px] ${className}`}>
      <input
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="peer sr-only"
      />

      <label
        htmlFor={id}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-[18px] px-4 py-3 outline-none transition-colors duration-200 hover:bg-ink/5 peer-focus-visible:ring-2 peer-focus-visible:ring-cta sm:rounded-[30px] sm:py-2">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink/[0.06] text-ink">
          <LuImageUp aria-hidden="true" size={22} />
        </span>
        <span className="min-w-0">
          <span className="block text-[16px] leading-6 font-semibold text-ink">
            Drop a leaf photo
          </span>
          <span className="block text-[12px] leading-[18px] text-ink/55">
            JPG, PNG or WEBP · up to 5 MB
          </span>
        </span>
      </label>

      <label
        htmlFor={id}
        className="app-btn-primary h-[52px] cursor-pointer px-6 text-[16px] whitespace-nowrap peer-focus-visible:ring-2 peer-focus-visible:ring-cta peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-paper">
        Analyze leaf
        <LuArrowUpRight aria-hidden="true" size={18} />
      </label>
    </div>
  );
}
