"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import Brand from "@/components/Brand";
import { Icon } from "@/components/app/icons";

const links = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "38 Classes", href: "/supported-plants" },
  { label: "Technology", href: "/technology" },
  { label: "About", href: "/about" },
  { label: "Responsible Use", href: "/responsible-use" },
];

function isActive(pathname: string, href: string): boolean {
  return !href.includes("#") && pathname === href;
}

/**
 * Marketing navigation in the app's design language (AppShell): a sticky
 * surface bar with hairline border, pill links, and the forest active fill;
 * on mobile a single-row header with a menu button opening a panel, exactly
 * like the app shell. On the home page the same bar is transparent over the
 * hero artwork with white links (inner pages have no hero to sit on).
 */
export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      aria-label="Main"
      className={
        isHome
          ? "absolute inset-x-0 top-0 z-30"
          : "sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur-md"
      }
    >
      <div
        className={`flex h-[72px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-10 ${
          isHome
            ? "xl:absolute xl:top-10 xl:right-[116px] xl:left-[116px] xl:h-16 xl:px-0"
            : "mx-auto w-full max-w-[1728px] xl:px-[116px]"
        }`}
      >
        <Link
          href={isHome ? "#top" : "/"}
          onClick={closeMenu}
          className={`shrink-0 font-display text-[28px] leading-[37.4px] transition-opacity duration-200 hover:opacity-80 xl:text-[34px] ${
            isHome ? "text-paper" : "text-inkstrong"
          }`}
        >
          <Brand />
        </Link>

        {/* Desktop links — app-style pills with a dark active fill. */}
        <ul className="hidden list-none items-center gap-1 p-0 lg:flex">
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-[14px] font-medium leading-5 transition-colors duration-200 ${
                    active
                      ? "bg-forest text-white"
                      : isHome
                        ? "text-paper hover:bg-white/15"
                        : "text-inkstrong hover:bg-soft"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Wrapper hides below sm: the unlayered .app-btn-* display would
              otherwise override Tailwind's `hidden` on the buttons. */}
          {/* Log in / Sign up share one size system (h-11, px-5, 14px semibold
              pill) in both nav variants; only the surface differs over the
              hero artwork. */}
          <div className="hidden items-center gap-2 sm:flex sm:gap-3">
            <Link
              href="/login"
              className={
                isHome
                  ? "inline-flex h-11 items-center justify-center rounded-full px-5 text-[14px] font-semibold leading-5 text-paper transition-colors duration-200 hover:bg-white/15"
                  : "app-btn-quiet h-11 px-5 text-[14px] font-semibold"
              }
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="app-btn-primary h-11 px-5 text-[14px] font-semibold"
            >
              Sign up
              <LuArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="marketing-menu"
            onClick={() => setMenuOpen((value) => !value)}
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-200 lg:hidden ${
              isHome
                ? "border border-white/40 bg-white/10 text-paper hover:bg-white/20"
                : "border border-line bg-surface text-inkstrong hover:bg-soft"
            }`}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={21} />
          </button>
        </div>
      </div>

      {/* Mobile menu panel — stacked app-style rows, mirrors AppShell drawer. */}
      {menuOpen && (
        <div
          id="marketing-menu"
          className="absolute inset-x-3 top-[calc(100%+8px)] rounded-2xl border border-line bg-surface p-3 shadow-[0_18px_40px_-24px_rgba(16,52,59,0.35)] sm:inset-x-8 lg:hidden"
        >
          <ul className="flex list-none flex-col gap-1 p-0">
            {links.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-[15px] font-medium transition-colors duration-200 ${
                      active ? "bg-forest text-white" : "text-inkstrong hover:bg-soft"
                    }`}
                  >
                    {link.label}
                    <LuArrowUpRight
                      aria-hidden="true"
                      size={16}
                      className={active ? "text-white/70" : "text-muted"}
                    />
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/roadmap"
                onClick={closeMenu}
                aria-current={pathname === "/roadmap" ? "page" : undefined}
                className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-[15px] font-medium transition-colors duration-200 ${
                  pathname === "/roadmap"
                    ? "bg-forest text-white"
                    : "text-inkstrong hover:bg-soft"
                }`}
              >
                Roadmap & Changelog
                <LuArrowUpRight
                  aria-hidden="true"
                  size={16}
                  className={pathname === "/roadmap" ? "text-white/70" : "text-muted"}
                />
              </Link>
            </li>
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3">
            <Link
              href="/login"
              onClick={closeMenu}
              className="app-btn-quiet h-11 px-4 text-[14px] font-semibold"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              onClick={closeMenu}
              className="app-btn-primary h-11 px-4 text-[14px] font-semibold"
            >
              Sign up
              <LuArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
