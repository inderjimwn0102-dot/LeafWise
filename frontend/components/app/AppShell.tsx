"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Brand from "@/components/Brand";
import { AppContext, type AppTheme, type AppUser } from "@/components/app/AppContext";
import { Icon, type IconName } from "@/components/app/icons";

type NavItem = { href: string; label: string; icon: IconName };

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: "home" },
  { href: "/predict", label: "Scan Leaf", icon: "scan" },
  { href: "/history", label: "History", icon: "history" },
  { href: "/classes", label: "38 Classes", icon: "grid" },
  { href: "/photo-guide", label: "Photo Guide", icon: "image" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/dashboard") return pathname === "/dashboard" || pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Shared marketing wordmark (`Brand`), sized/colored for the light app surface. */
function Logo() {
  return (
    <Link
      href="/dashboard"
      className="font-display text-[28px] leading-[37.4px] text-inkstrong transition-opacity duration-200 hover:opacity-80 xl:text-[34px]"
    >
      <Brand />
    </Link>
  );
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Application" className="flex flex-col gap-1.5">
      {NAV.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className="flex items-center gap-3.5 rounded-xl px-4 py-3 text-[15px] font-medium transition-colors"
            style={{
              background: active ? "var(--app-fill)" : "transparent",
              color: active ? "#fff" : "var(--color-inkstrong)",
            }}
          >
            <Icon name={item.icon} size={20} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarFooter({
  signOut,
  pathname,
  onNavigate,
}: {
  signOut: () => Promise<void>;
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="mt-auto flex flex-col gap-1.5 pt-10">
      <Link
        href="/settings"
        onClick={onNavigate}
        aria-current={pathname === "/settings" ? "page" : undefined}
        className="flex items-center gap-3.5 rounded-xl px-4 py-3 text-[15px] font-medium transition-colors"
        style={{
          background: pathname === "/settings" ? "var(--app-fill)" : "transparent",
          color: pathname === "/settings" ? "#fff" : "var(--color-inkstrong)",
        }}
      >
        <Icon name="settings" size={20} />
        Settings
      </Link>
      <form action={signOut}>
        <button
          type="submit"
          className="flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-left text-[15px] font-medium text-inkstrong transition-colors hover:bg-soft"
        >
          <Icon name="logout" size={20} />
          Logout
        </button>
      </form>
    </div>
  );
}

export default function AppShell({
  user,
  signOut,
  children,
}: {
  user: AppUser;
  signOut: () => Promise<void>;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<AppTheme>("light");
  const [themeLoaded, setThemeLoaded] = useState(false);

  // Load the saved theme once for the whole app session (deferred via rAF,
  // matching PageHeader's pattern, so SSR/hydration agree on "light" first).
  // The persist effect stays idle until loading finishes so the default
  // "light" can never overwrite a saved "dark" preference on mount.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setTheme(window.localStorage.getItem("leafwise:theme") === "dark" ? "dark" : "light");
      setThemeLoaded(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!themeLoaded) return;
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("leafwise:theme", theme);
  }, [theme, themeLoaded]);

  return (
    <AppContext.Provider value={{ user, signOut, theme, setTheme }}>
      <div className="app-root min-h-screen lg:grid lg:grid-cols-[270px_minmax(0,1fr)]">
        <aside className="sticky top-0 hidden h-screen flex-col border-r border-line bg-surface px-6 py-9 lg:flex">
          <div className="px-3">
            <Logo />
          </div>
          <div className="mt-14">
            <NavLinks pathname={pathname} />
          </div>
          <div className="px-1 mt-auto">
            <SidebarFooter signOut={signOut} pathname={pathname} />
          </div>
        </aside>

        <div className="flex min-h-screen flex-col">
          <div className="flex items-center justify-between border-b border-line bg-surface px-5 py-4 lg:hidden">
            <Logo />
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-inkstrong"
            >
              <Icon name={menuOpen ? "close" : "menu"} size={21} />
            </button>
          </div>
          {menuOpen && (
            <div className="fixed inset-0 z-30 bg-forest/30 lg:hidden" onClick={() => setMenuOpen(false)}>
              <div
                className="flex h-full w-69 max-w-[85vw] flex-col border-r border-line bg-surface px-6 py-8"
                onClick={(event) => event.stopPropagation()}
              >
                <Logo />
                <div className="mt-12">
                  <NavLinks pathname={pathname} onNavigate={() => setMenuOpen(false)} />
                </div>
                <SidebarFooter
                  signOut={signOut}
                  pathname={pathname}
                  onNavigate={() => setMenuOpen(false)}
                />
              </div>
            </div>
          )}

          <main className="app-scroll min-w-0 flex-1 px-4 py-6 sm:px-8 lg:px-14 lg:py-10">
            <div className="mx-auto w-full max-w-375">{children}</div>
          </main>
        </div>
      </div>
    </AppContext.Provider>
  );
}
