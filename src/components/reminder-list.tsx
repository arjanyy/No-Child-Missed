import {
  Bell,
  CalendarClock,
  HeartPulse,
  Ruler,
  Syringe,
} from "lucide-react";
import { findChild, reminders as allReminders } from "@/lib/mock-data";
import { Reminder } from "@/lib/types";
import { PriorityChip } from "./status-chip";
import { formatRelative } from "@/lib/utils";

const TYPE_ICON: Record<Reminder["type"], typeof Bell> = {
  "7-days-before": Syringe,
  "48-hours-before": CalendarClock,
  "same-day": Bell,
  "missed-vaccine": Syringe,
  "missed-checkup": HeartPulse,
  "growth-monthly": Ruler,
  milestone: HeartPulse,
};

export function ReminderList({
  filterChildIds,
  reminders: remindersProp,
  emptyText = "Nuk ka kujtesa aktive.",
}: {
  filterChildIds?: string[];
  reminders?: Reminder[];
  emptyText?: string;
}) {
  const source = remindersProp ?? allReminders;
  const list = source
    .filter((r) => !filterChildIds || filterChildIds.includes(r.childId))
    .sort(
      (a, b) =>
        priorityWeight(b.priority) - priorityWeight(a.priority) ||
        +new Date(a.dueDate) - +new Date(b.dueDate),
    );

  if (list.length === 0) {
    return (
      <div className="card p-5 text-sm text-slate-500">{emptyText}</div>
    );
  }

  return (
    <ul className="space-y-2">
      {list.map((r) => {
        const child = findChild(r.childId);
        const Icon = TYPE_ICON[r.type] ?? Bell;
        return (
          <li
            key={r.id}
            className="card flex items-start gap-3 p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200">
              <Icon className="h-4 w-4" aria-hidden />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium text-slate-900">
                  {child?.fullName}
                </span>
                <span className="text-xs text-slate-500">
                  · {r.serviceType}
                </span>
                <PriorityChip priority={r.priority} />
              </div>
              <p className="mt-1 text-sm text-slate-600">{r.message}</p>
              <div className="mt-1 text-xs text-slate-500">
                Afati {formatRelative(r.dueDate)}
              </div>
            </div>
            <button type="button" className="btn-secondary self-center">
              Shiko
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function priorityWeight(p: Reminder["priority"]) {
  return { low: 1, medium: 2, high: 3, critical: 4 }[p];
}
