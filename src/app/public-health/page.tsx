"use client";

import {
  AlertOctagon,
  BarChart3,
  CalendarX2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Syringe,
  Users,
} from "lucide-react";
import { ApiBanner } from "@/components/api-banner";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { SafetyBanner } from "@/components/safety-banner";
import { CoverageTrendChart } from "@/components/charts/coverage-trend-chart";
import { MunicipalityCoverageChart } from "@/components/charts/municipality-bar-chart";
import { AgeBucketChart } from "@/components/charts/age-bucket-chart";
import { CoverageHeatmap } from "@/components/coverage-heatmap";
import { OutbreakRiskSection } from "@/components/outbreak-risk-section";
import { fetchAnalyticsDashboard } from "@/lib/api/analytics";
import { useApiQuery } from "@/lib/hooks/use-api";
import { municipalityAnalytics } from "@/lib/mock-data";
import { coverageHeatmap, detectOutbreaks } from "@/lib/outbreak";
import type { HeatmapRow } from "@/lib/outbreak";

export default function PublicHealthPage() {
  const { data: api, fromApi, error, loading } = useApiQuery(
    fetchAnalyticsDashboard,
  );

  const municipalityAnalyticsData =
    api?.municipalities ?? municipalityAnalytics;

  const total = municipalityAnalyticsData.reduce(
    (acc, m) => ({
      registered: acc.registered + m.registeredChildren,
      overdue: acc.overdue + m.overdueVaccines,
      missed: acc.missed + m.missedCheckups,
      high: acc.high + m.highRiskChildren,
    }),
    { registered: 0, overdue: 0, missed: 0, high: 0 },
  );
  const weightedCoverage =
    api?.summary.weightedCoveragePercent ??
    Math.round(
      municipalityAnalyticsData.reduce(
        (acc, m) => acc + m.coveragePercent * m.registeredChildren,
        0,
      ) / total.registered,
    );

  const outbreaks = api?.outbreak.alerts ?? detectOutbreaks();
  const urgentOutbreaks = outbreaks.filter(
    (o) => o.severity === "urgent" || o.severity === "high",
  );
  const heatmap: HeatmapRow[] =
    (api?.heatmap as HeatmapRow[] | undefined) ?? coverageHeatmap();

  const displayTotal = api?.summary ?? total;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Shëndeti publik"
        description="Mbulim anonim · rrezik shpërthimi."
        actions={
          <span className="chip bg-violet-50 text-violet-700 ring-violet-200">
            <Sparkles className="h-3.5 w-3.5" /> Shpërthime
          </span>
        }
      />

      <SafetyBanner />

      <ApiBanner fromApi={fromApi} error={error} />

      {loading ? (
        <div className="card h-24 animate-pulse bg-slate-100" />
      ) : null}

      <OutbreakRiskSection
        vaccinePanel={api?.outbreak.vaccinePanel}
        allAlerts={api?.outbreak.alerts}
        summary={api?.outbreak.summary}
      />

      {/* HERO + Quick wins */}
      <section className="card overflow-hidden p-0">
        <div className="relative bg-gradient-to-br from-violet-50 via-white to-sky-50 p-5 sm:p-7">
          <div
            aria-hidden
            className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-violet-200/40 blur-3xl"
          />
          <div className="relative grid items-center gap-5 sm:grid-cols-[1fr_auto]">
            <div>
              <span className="chip bg-white/80 text-violet-700 ring-violet-200">
                <BarChart3 className="h-3.5 w-3.5" /> Përmbledhje kombëtare
              </span>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                {weightedCoverage}% mbulim
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {urgentOutbreaks.length === 0 ? (
                  <>
                    Asnjë shpërthim urgjent. {outbreaks.length} në monitorim.
                  </>
                ) : (
                  <>
                    <strong className="text-rose-700">
                      {urgentOutbreaks.length} rrezik
                      {urgentOutbreaks.length === 1 ? "" : "e"} urgjent
                      {urgentOutbreaks.length === 1 ? "" : "e"} shpërthimi
                    </strong>{" "}
                    në komuna — veprim i shpejtë.
                  </>
                )}
              </p>
            </div>
            <div
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 ring-1 ring-inset ${
                urgentOutbreaks.length === 0
                  ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                  : "bg-rose-50 text-rose-700 ring-rose-200"
              }`}
            >
              {urgentOutbreaks.length === 0 ? (
                <ShieldCheck className="h-5 w-5" />
              ) : (
                <AlertOctagon className="h-5 w-5" />
              )}
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wide opacity-70">
                  Statusi i rrezikut
                </div>
                <div className="text-sm font-semibold">
                  {urgentOutbreaks.length === 0
                    ? "Stabil"
                    : `${urgentOutbreaks.length} zona të nxehta`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          label="Mbulimi (i peshuar)"
          value={`${weightedCoverage}%`}
          icon={Syringe}
          tone="info"
        />
        <StatCard
          label="Fëmijë të regjistruar"
          value={displayTotal.registered.toLocaleString()}
          icon={Users}
        />
        <StatCard
          label="Vaksina me vonesë"
          value={displayTotal.overdue}
          icon={AlertOctagon}
          tone="bad"
        />
        <StatCard
          label="Kontrolle të humbura"
          value={displayTotal.missed}
          icon={CalendarX2}
          tone="warn"
        />
        <StatCard
          label="Fëmijë me rrezik të lartë"
          value={displayTotal.high}
          icon={ShieldAlert}
          tone="info"
        />
      </section>

      {/* HEATMAP + CHARTS */}
      <section className="grid gap-6 lg:grid-cols-2">
        <CoverageHeatmap rows={heatmap} />
        <MunicipalityCoverageChart
          municipalities={municipalityAnalyticsData}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <CoverageTrendChart data={api?.monthlyTrend} />
        <AgeBucketChart data={api?.ageBucketStats} />
      </section>

      {/* AUTO CAMPAIGNS */}
      <section className="card p-5">
        <h3 className="font-semibold text-slate-900">
          Fushatat e rekomanduara (të sugjeruara nga AI)
        </h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          {outbreaks.slice(0, 3).map((o) => (
            <li
              key={o.id}
              className="flex items-start gap-2 rounded-xl bg-slate-50 p-3"
            >
              <Sparkles
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-600"
                aria-hidden
              />
              <div>
                <strong className="text-slate-900">{o.municipality}:</strong>{" "}
                {o.recommendedAction}
              </div>
            </li>
          ))}
          {outbreaks.length === 0 ? (
            <li className="rounded-xl bg-emerald-50 p-3 ring-1 ring-inset ring-emerald-200">
              Asnjë rajon nuk ka nevojë për fushatë urgjente për momentin.
            </li>
          ) : null}
        </ul>
      </section>
    </div>
  );
}
