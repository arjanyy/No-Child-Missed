import Link from "next/link";
import {
  Activity,
  BarChart3,
  Bell,
  Brain,
  CalendarCheck,
  HeartHandshake,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  Syringe,
  Users,
} from "lucide-react";
import { InstallAppPrompt } from "@/components/install-app-prompt";

const features = [
  {
    icon: Brain,
    title: "Parashikim “Çka nëse…”",
    description: "Rreziku për 90 ditë — i shpjeguar.",
  },
  {
    icon: Syringe,
    title: "Linja e vaksinave",
    description: "Skema sipas moshës · vonesa · rikthim.",
  },
  {
    icon: Bell,
    title: "Kujtesa → veprime",
    description: "Një prekje: cakto, njofto, ndiq.",
  },
  {
    icon: HeartHandshake,
    title: "Koordinim",
    description: "Prind, mjek, infermier — një linjë.",
  },
  {
    icon: BarChart3,
    title: "Shpërthime",
    description: "Zona me mbulim të ulët · fushata.",
  },
  {
    icon: ShieldCheck,
    title: "Privatësi",
    description: "Qasje sipas rolit · të dhëna të grumbulluara.",
  },
];

const audiences = [
  {
    title: "Si prind",
    description: "Vaksina, kontrolle, kujtesa.",
    href: "/login?role=parent&step=auth",
    accent: "from-sky-500 to-blue-600",
    icon: Users,
  },
  {
    title: "Si mjek",
    description: "Fëmijët e caktuar · konfirmime.",
    href: "/login?role=pediatrician",
    accent: "from-emerald-500 to-teal-600",
    icon: Stethoscope,
  },
  {
    title: "Shëndeti publik",
    description: "Mbulim · analitika anonime.",
    href: "/login?role=public-health",
    accent: "from-violet-500 to-purple-600",
    icon: BarChart3,
  },
];

export default function LandingPage() {
  return (
    <div>
      <InstallAppPrompt />
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-0 -z-10 bg-grid opacity-50" aria-hidden />
        <div className="absolute -top-32 right-0 -z-10 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" aria-hidden />
        <div className="absolute -bottom-24 left-0 -z-10 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" aria-hidden />

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="chip bg-brand-50 text-brand-700 ring-brand-200">
              <Sparkles className="h-3.5 w-3.5" />
              AI për shëndetin parandalues
            </span>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              No Child Missed
            </h1>
            <p className="mt-2 text-lg font-medium text-slate-700">
              Shëndeti preventiv i familjes — në një vend
            </p>
            <p className="mt-4 max-w-xl text-base text-slate-600">
              Parashikon rrezikun, parandalon vonesat dhe lidh prindër, mjekë dhe
              shëndetin publik me veprime të shpejta.
            </p>

            <p className="mt-5 rounded-2xl border border-brand-100 bg-brand-50/50 p-4 text-sm text-brand-900">
              Asnjë fëmijë pa vaksinë, kontroll ose ndjekje për shkak të datash të
              harruara apo regjistrave të shkëputura.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/login?role=parent&step=auth" className="btn-primary">
                Hyr si prind
              </Link>
              <Link
                href="/login?role=pediatrician"
                className="btn-secondary"
              >
                Hyr si mjek
              </Link>
              <Link href="/login?role=public-health" className="btn-ghost">
                Shëndeti publik
              </Link>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
              <Smartphone className="h-4 w-4 text-brand-600" aria-hidden />
              <span>
                Instalo në telefon ·{" "}
                <span className="font-medium text-slate-700">
                  Shto në ekranin kryesor
                </span>
                {" "}· funksionon offline për kujtesat
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="card overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Activity className="h-4 w-4 text-brand-600" />
                  Sot — përmbledhje
                </div>
                <span className="chip bg-emerald-50 text-emerald-700 ring-emerald-200">
                  Demostrim
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3">
                <DemoStat label="Fëmijë" value="5" />
                <DemoStat label="Në kohë" value="1" tone="good" />
                <DemoStat label="Afër afatit" value="1" tone="warn" />
                <DemoStat label="Me vonesë" value="2" tone="bad" />
                <DemoStat label="Sinjale AI" value="6" tone="info" />
                <DemoStat label="Mbulim" value="84%" tone="info" />
              </div>
              <div className="space-y-2 border-t border-slate-100 px-5 py-4 text-sm">
                <Reminder
                  icon={Syringe}
                  text="MMR · Leon · 5 ditë"
                  tone="warn"
                />
                <Reminder
                  icon={CalendarCheck}
                  text="Kontroll · Rina · 12 ditë vonesë"
                  tone="bad"
                />
                <Reminder
                  icon={Brain}
                  text="AI · Drini · shumë kujtesa"
                  tone="info"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audience cards */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {audiences.map((a) => (
            <Link
              key={a.title}
              href={a.href}
              className="group card overflow-hidden p-0"
            >
              <div className={`bg-gradient-to-br ${a.accent} p-5 text-white`}>
                <a.icon className="h-7 w-7" aria-hidden />
                <h3 className="mt-3 text-lg font-semibold">{a.title}</h3>
                <p className="mt-1 text-sm text-white/85">{a.description}</p>
              </div>
              <div className="px-5 py-3 text-sm font-medium text-brand-700 group-hover:text-brand-800">
                Hyr →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Kujdes parandalues i koordinuar
            </h2>
            <p className="mt-3 text-slate-600">
              Një linjë kujdesi për prindër, mjekë dhe shëndetin publik.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="card p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200">
                  <f.icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-3 font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <div className="card flex items-start gap-4 p-6">
            <ShieldCheck className="h-6 w-6 shrink-0 text-violet-600" aria-hidden />
            <p className="text-sm text-slate-700">
              Mbështet ndjekjen parandaluese — <strong>nuk</strong> zëvendëson
              mjekun. Vaksinat dhe vendimet duhet konfirmuar nga profesionistë
              sipas udhëzimeve zyrtare.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function DemoStat({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "good" | "warn" | "bad" | "info";
}) {
  const tones: Record<string, string> = {
    default: "bg-slate-50 text-slate-700",
    good: "bg-emerald-50 text-emerald-700",
    warn: "bg-amber-50 text-amber-700",
    bad: "bg-rose-50 text-rose-700",
    info: "bg-violet-50 text-violet-700",
  };
  return (
    <div className={`rounded-xl px-3 py-2 ${tones[tone]}`}>
      <div className="text-[11px] font-medium uppercase tracking-wide opacity-70">
        {label}
      </div>
      <div className="mt-1 text-xl font-semibold">{value}</div>
    </div>
  );
}

function Reminder({
  icon: Icon,
  text,
  tone,
}: {
  icon: typeof Activity;
  text: string;
  tone: "warn" | "bad" | "info";
}) {
  const tones = {
    warn: "text-amber-700 bg-amber-50",
    bad: "text-rose-700 bg-rose-50",
    info: "text-violet-700 bg-violet-50",
  } as const;
  return (
    <div className="flex items-center gap-3">
      <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${tones[tone]}`}>
        <Icon className="h-3.5 w-3.5" />
      </span>
      <span className="text-slate-700">{text}</span>
    </div>
  );
}
