"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ChildCard } from "@/components/child-card";
import { ReminderList } from "@/components/reminder-list";
import { RiskPanel } from "@/components/risk-panel";
import { SafetyBanner } from "@/components/safety-banner";
import { ApiBanner } from "@/components/api-banner";
import { fetchParentDashboard } from "@/lib/api/parent";
import { ApiError } from "@/lib/api/client";
import { useSession } from "@/lib/store";
import { children as mockChildren, risksFor } from "@/lib/mock-data";
import { scoreFor } from "@/lib/risk";
import type { ParentDashboardResponse } from "@/lib/api/parent";

export default function ParentDashboardPage() {
  const token = useSession((s) => s.accessToken);
  const [data, setData] = useState<ParentDashboardResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    fetchParentDashboard(token)
      .then((d) => {
        setData(d);
        setError(null);
      })
      .catch((e) => {
        setData(null);
        setError(
          e instanceof ApiError
            ? e.message
            : "S’u lidh me API-n. Kontrollo që backend-i është në portin 4000.",
        );
      })
      .finally(() => setLoading(false));
  }, [token]);

  const parentChildren = data?.children ?? mockChildren.filter(
    (c) => c.parentId === "parent-1",
  );
  const childIds = parentChildren.map((c) => c.id);
  const reminders = data?.reminders;

  const focusChild = data?.focusChild
    ? {
        child: data.focusChild.child,
        breakdown: data.focusChild.breakdown,
        alerts: data.focusChild.alerts,
      }
    : (() => {
        const c =
          parentChildren
            .map((ch) => ({ c: ch, score: scoreFor(ch).score }))
            .sort((a, b) => b.score - a.score)[0]?.c ?? parentChildren[0];
        if (!c) return null;
        return {
          child: c,
          breakdown: scoreFor(c),
          alerts: risksFor(c.id),
        };
      })();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Paneli i prindit"
        description="Vaksina, kontrolle, kujtesa — një vend."
        actions={
          <Link href="/parent/add-child" className="btn-primary">
            <Plus className="h-4 w-4" />
            Shto fëmijë
          </Link>
        }
      />

      <ApiBanner fromApi={Boolean(data && token)} error={error} />

      <SafetyBanner />

      {loading ? (
        <div className="card h-40 animate-pulse bg-slate-100" />
      ) : (
        <>
          <section className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900">
                Fëmijët e tu
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {parentChildren.map((c) => (
                  <ChildCard key={c.id} child={c} />
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900">
                Kujtesat
              </h2>
              <ReminderList
                filterChildIds={childIds}
                reminders={reminders}
                emptyText="Nuk ka kujtesa aktive."
              />
            </div>
          </section>

          {focusChild ? (
            <section className="space-y-3">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-semibold text-slate-900">
                  AI parandaluese
                </h2>
                <Link
                  href="/parent/risk"
                  className="text-sm font-medium text-brand-700 hover:text-brand-800"
                >
                  Parashikimi →
                </Link>
              </div>
              <RiskPanel
                child={focusChild.child}
                breakdown={focusChild.breakdown}
                alerts={focusChild.alerts}
              />
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}
