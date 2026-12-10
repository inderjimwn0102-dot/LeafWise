"use client";

import Link from "next/link";
import { useActionState } from "react";
import { FaGoogle } from "react-icons/fa";
import {
  signIn,
  signInWithGoogle,
  signUp,
  type AuthState,
} from "@/lib/auth/actions";

type AuthFormProps = {
  mode: "login" | "signup";
  next?: string;
};

const copy = {
  login: {
    title: "Welcome back",
    subtitle: "Sign in to keep scanning and tracking your plants.",
    submit: "Sign in",
    switchText: "New to Leafwise?",
    switchLabel: "Create an account",
    switchHref: "/signup",
  },
  signup: {
    title: "Create your account",
    subtitle: "Start building your leaf-health history in a minute.",
    submit: "Create account",
    switchText: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "/login",
  },
} as const;

export default function AuthForm({ mode, next = "/dashboard" }: AuthFormProps) {
  const action = mode === "login" ? signIn : signUp;
  const [state, formAction, pending] = useActionState<AuthState, FormData>(
    action,
    undefined,
  );
  const text = copy[mode];

  return (
    <div className="w-full rounded-3xl border border-line bg-surface p-6 shadow-[0_24px_50px_-32px_rgba(16,52,59,0.35)] sm:p-8">
      <h1 className="font-display text-[32px] leading-[1.15] text-inkstrong sm:text-[36px]">
        {text.title}
      </h1>
      <p className="mt-2.5 text-[15px] leading-6 text-muted">{text.subtitle}</p>

      <form action={formAction} className="mt-7 flex flex-col gap-4">
        <input type="hidden" name="next" value={next} />

        {mode === "signup" && (
          <label className="block">
            <span className="app-label">Full name</span>
            <input
              name="fullName"
              type="text"
              autoComplete="name"
              required
              placeholder="Your name"
              className="app-input h-12"
            />
          </label>
        )}

        <label className="block">
          <span className="app-label">Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className="app-input h-12"
          />
        </label>

        <label className="block">
          <span className="mb-[7px] flex items-center justify-between text-[13px] font-semibold text-inkstrong">
            Password
            {mode === "login" && (
              <Link
                href="/forgot-password"
                className="text-[13px] font-semibold text-cta underline-offset-4 hover:underline"
              >
                Forgot password?
              </Link>
            )}
          </span>
          <input
            name="password"
            type="password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            required
            minLength={8}
            placeholder="At least 8 characters"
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
          {pending ? "Please wait…" : text.submit}
        </button>
      </form>

      <div className="my-6 flex items-center gap-4 text-[13px] text-muted">
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>

      <form action={signInWithGoogle}>
        <input type="hidden" name="next" value={next} />
        <button
          type="submit"
          className="app-btn-quiet h-12 w-full gap-3 px-6 text-[15px] font-semibold"
        >
          <FaGoogle aria-hidden="true" size={18} />
          Continue with Google
        </button>
      </form>

      <p className="mt-7 text-center text-[14px] leading-6 text-muted">
        {text.switchText}{" "}
        <Link
          href={`${text.switchHref}?next=${encodeURIComponent(next)}`}
          className="font-semibold text-cta underline-offset-4 hover:underline"
        >
          {text.switchLabel}
        </Link>
      </p>
    </div>
  );
}
