"use client";

import Link from "next/link";
import { useActionState } from "react";
import { LuArrowLeft } from "react-icons/lu";
import {
  requestPasswordReset,
  updatePassword,
  type AuthState,
} from "@/lib/auth/actions";

type PasswordFormProps = {
  mode: "forgot" | "reset";
};

export default function PasswordForm({ mode }: PasswordFormProps) {
  const action = mode === "forgot" ? requestPasswordReset : updatePassword;
  const [state, formAction, pending] = useActionState<AuthState, FormData>(
    action,
    undefined,
  );
  const isForgot = mode === "forgot";

  return (
    <div className="w-full rounded-3xl border border-line bg-surface p-6 shadow-[0_24px_50px_-32px_rgba(16,52,59,0.35)] sm:p-8">
      <h1 className="font-display text-[32px] leading-[1.15] text-inkstrong sm:text-[36px]">
        {isForgot ? "Reset your password" : "Choose a new password"}
      </h1>
      <p className="mt-2.5 text-[15px] leading-6 text-muted">
        {isForgot
          ? "We'll email you a secure link to choose a new password."
          : "Use at least 8 characters. This will replace your current password."}
      </p>

      <form action={formAction} className="mt-7 flex flex-col gap-4">
        <label className="block">
          <span className="app-label">
            {isForgot ? "Email" : "New password"}
          </span>
          <input
            name={isForgot ? "email" : "password"}
            type={isForgot ? "email" : "password"}
            autoComplete={isForgot ? "email" : "new-password"}
            required
            minLength={isForgot ? undefined : 8}
            placeholder={isForgot ? "you@example.com" : "At least 8 characters"}
            className="app-input h-12"
          />
        </label>

        <div aria-live="polite" className="text-[14px]">
          {state?.error && (
            <p className="app-alert-error rounded-xl px-4 py-3">{state.error}</p>
          )}
          {state?.message && (
            <p className="rounded-xl bg-healthy-tint px-4 py-3 font-medium text-healthy-text">
              {state.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={pending}
          className="app-btn-primary h-12 w-full px-6 text-[15px] font-semibold"
        >
          {pending
            ? "Please wait…"
            : isForgot
              ? "Send reset link"
              : "Update password"}
        </button>
      </form>

      <p className="mt-7 text-center text-[14px] leading-6 text-muted">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 font-semibold text-cta underline-offset-4 hover:underline"
        >
          <LuArrowLeft aria-hidden="true" size={15} />
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
