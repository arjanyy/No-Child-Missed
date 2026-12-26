"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Activity, LogOut, Stethoscope } from "lucide-react";
import { useSession } from "@/lib/store";
import { cn } from "@/lib/utils";

const ROLE_HOME: Record<string, string> = {
  parent: "/parent",
  pediatrician: "/provider",
  nurse: "/provider",
  "public-health": "/public-health",
};

const NAV_BY_ROLE: Record<string, { href: string; label: string }[]> = {
  parent: [
    { href: "/parent", label: "Paneli" },
    { href: "/parent/appointments", label: "Takimet" },
    { href: "/parent/risk", label: "Rreziku AI" },
    { href: "/parent/messages", label: "Mesazhet" },
    { href: "/parent/documents", label: "Dokumentet" },
    { href: "/parent/settings", label: "Cilësimet" },
  ],
  pediatrician: [
    { href: "/provider", label: "Paneli" },
    { href: "/provider/messages", label: "Mesazhet" },
    { href: "/provider/settings", label: "Cilësimet" },
  ],
  nurse: [
    { href: "/provider", label: "Paneli" },
    { href: "/provider/messages", label: "Mesazhet" },
    { href: "/provider/settings", label: "Cilësimet" },
  ],
  "public-health": [
    { href: "/public-health", label: "Përmbledhja" },
    { href: "/public-health/campaigns", label: "Fushatat" },
    { href: "/public-health/settings", label: "Cilësimet" },
  ],
};

export function TopBar() {
  const pathname = usePathname();
  const router = useRouter();
  const role = useSession((s) => s.role);
  const signOut = useSession((s) => s.signOut);
  const simpleMode = useSession((s) => s.simpleMode);
  const setSimpleMode = useSession((s) => s.setSimpleMode);

  const nav = role ? NAV_BY_ROLE[role] ?? [] : [];
  const home = role ? ROLE_HOME[role] : "/";

  function handleSignOut() {
    signOut();
    router.push("/");
  }

  return (
    <header
      className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={home}
          className="flex items-center gap-2 text-slate-900"
          aria-label="Faqja kryesore — No Child Missed"
        >
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-soft">
            <Stethoscope className="h-5 w-5" aria-hidden />
            <Activity className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-emerald-500 p-0.5 text-white" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold">No Child Missed</span>
            <span className="text-[11px] text-slate-500">
              Shëndeti preventiv i fëmijës
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Menyja kryesore"
        >
          {nav.map((n) => {
            const active =
              pathname === n.href ||
              (n.href !== home && pathname.startsWith(n.href));
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "rounded-xl px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                  active && "bg-brand-50 text-brand-700 hover:bg-brand-50",
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <label className="hidden items-center gap-2 text-xs text-slate-600 sm:flex">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 text-brand-600"
              checked={simpleMode}
              onChange={(e) => setSimpleMode(e.target.checked)}
              aria-label="Aktivizo modalitetin e thjeshtë"
            />
            E thjeshtë
          </label>
          {role ? (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1 rounded-xl p-2 text-xs text-slate-600 hover:bg-slate-100 sm:px-2 sm:py-1.5"
              aria-label="Dil"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Dil</span>
            </button>
          ) : (
            <Link
              href="/login"
              className="rounded-xl bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
            >
              Hyr
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
