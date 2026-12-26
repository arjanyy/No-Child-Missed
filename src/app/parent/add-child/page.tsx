"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, ChevronLeft } from "lucide-react";
import { ApiBanner } from "@/components/api-banner";
import { createChild } from "@/lib/api/children";
import { PageHeader } from "@/components/page-header";
import { useSession } from "@/lib/store";

const MUNICIPALITIES = [
  "Prishtina",
  "Prizren",
  "Peja",
  "Mitrovica",
  "Ferizaj",
] as const;

export default function AddChildPage() {
  const router = useRouter();
  const token = useSession((s) => s.accessToken);
  const [submitted, setSubmitted] = useState(false);
  const [fromApi, setFromApi] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: "",
    dateOfBirth: "",
    gender: "F",
    municipality: "Prishtina",
    healthCenter: "QKMF Prishtina",
    allergies: "",
    chronicConditions: "",
    emergencyName: "",
    emergencyPhone: "",
    emergencyRelation: "",
  });

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (token) {
      try {
        await createChild(token, {
          fullName: form.fullName,
          dateOfBirth: form.dateOfBirth,
          gender: form.gender as "F" | "M" | "O",
          municipality: form.municipality,
          healthCenter: form.healthCenter,
          allergies: form.allergies
            ? form.allergies.split(",").map((s) => s.trim())
            : [],
          chronicConditions: form.chronicConditions
            ? form.chronicConditions.split(",").map((s) => s.trim())
            : [],
          emergencyContact: {
            name: form.emergencyName,
            phone: form.emergencyPhone,
            relation: form.emergencyRelation,
          },
        });
        setFromApi(true);
        setSubmitted(true);
        setTimeout(() => router.push("/parent"), 1500);
        return;
      } catch (err) {
        setError(err instanceof Error ? err.message : "API gabim");
      }
    }
    setSubmitted(true);
    setTimeout(() => router.push("/parent"), 1500);
  }

  return (
    <div className="space-y-6">
      <Link
        href="/parent"
        className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900"
      >
        <ChevronLeft className="h-4 w-4" /> Kthehu te paneli
      </Link>

      <PageHeader
        title="Shto një fëmijë"
        description="Nis profilin dhe linjën e kujdesit."
      />

      <ApiBanner fromApi={fromApi} error={error} />

      {submitted ? (
        <div className="card flex items-start gap-3 p-5 ring-2 ring-emerald-200">
          <Check className="h-5 w-5 text-emerald-600" />
          <div>
            <div className="font-medium text-slate-900">
              {fromApi ? "U shtua në API" : "U shtua (demo)"}
            </div>
            <div className="text-sm text-slate-600">
              Në prodhim do të ruhej profili dhe linja e vaksinave.
            </div>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="card space-y-6 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Emri i plotë" required>
            <input
              required
              className="input"
              value={form.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              placeholder="p.sh. Era Hoxha"
            />
          </Field>
          <Field label="Data e lindjes" required>
            <input
              required
              type="date"
              className="input"
              value={form.dateOfBirth}
              onChange={(e) => update("dateOfBirth", e.target.value)}
            />
          </Field>
          <Field label="Gjinia">
            <select
              className="input"
              value={form.gender}
              onChange={(e) => update("gender", e.target.value)}
            >
              <option value="F">Femër</option>
              <option value="M">Mashkull</option>
              <option value="O">Tjetër</option>
            </select>
          </Field>
          <Field label="Komuna">
            <select
              className="input"
              value={form.municipality}
              onChange={(e) => update("municipality", e.target.value)}
            >
              {MUNICIPALITIES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Qendra shëndetësore">
            <input
              className="input"
              value={form.healthCenter}
              onChange={(e) => update("healthCenter", e.target.value)}
            />
          </Field>
          <Field
            label="Alergji"
            help="Të ndara me presje; lëre bosh nëse asnjë."
          >
            <input
              className="input"
              value={form.allergies}
              onChange={(e) => update("allergies", e.target.value)}
              placeholder="p.sh. Penicilinë"
            />
          </Field>
          <Field label="Sëmundje kronike">
            <input
              className="input"
              value={form.chronicConditions}
              onChange={(e) => update("chronicConditions", e.target.value)}
              placeholder="p.sh. Astëm i lehtë"
            />
          </Field>
        </div>

        <fieldset className="space-y-3">
          <legend className="section-title">Kontakt emergjent</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Emri">
              <input
                className="input"
                value={form.emergencyName}
                onChange={(e) => update("emergencyName", e.target.value)}
              />
            </Field>
            <Field label="Telefoni">
              <input
                className="input"
                value={form.emergencyPhone}
                onChange={(e) => update("emergencyPhone", e.target.value)}
              />
            </Field>
            <Field label="Lidhja">
              <input
                className="input"
                value={form.emergencyRelation}
                onChange={(e) => update("emergencyRelation", e.target.value)}
                placeholder="Nënë / Baba / Kujdestar"
              />
            </Field>
          </div>
        </fieldset>

        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn-primary">
            Ruaj fëmijën
          </button>
          <Link href="/parent" className="btn-secondary">
            Anulo
          </Link>
        </div>
        <p className="text-xs text-slate-500">
          Ky është një formular prototip. Asnjë e dhënë nuk dërgohet në server.
        </p>
      </form>
    </div>
  );
}

function Field({
  label,
  required,
  help,
  children,
}: {
  label: string;
  required?: boolean;
  help?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-slate-700">
        {label}
        {required ? <span className="text-rose-600"> *</span> : null}
      </span>
      <div className="mt-1">{children}</div>
      {help ? (
        <span className="mt-1 block text-xs text-slate-500">{help}</span>
      ) : null}
    </label>
  );
}
