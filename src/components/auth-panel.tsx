"use client";

import { useEffect, useState } from "react";
import {
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
  UserPlus,
} from "lucide-react";
import {
  demoLogin,
  fetchDemoAccounts,
  login,
  registerParent,
  type DemoAccount,
} from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import { Role } from "@/lib/types";
import { cn } from "@/lib/utils";

type AuthMode = "login" | "register";

export function AuthPanel({
  role,
  onSuccess,
  onBack,
}: {
  role: Role;
  onSuccess: (accessToken: string, user: import("@/lib/api/auth").AuthUser) => void;
  onBack: () => void;
}) {
  const canRegister = role === "parent";
  const [mode, setMode] = useState<AuthMode>("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [demoAccounts, setDemoAccounts] = useState<DemoAccount[]>([]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);

  useEffect(() => {
    void fetchDemoAccounts()
      .then(setDemoAccounts)
      .catch(() => setDemoAccounts([]));
  }, []);

  useEffect(() => {
    setError(null);
  }, [mode, email, password, name, confirmPassword, acceptTerms]);

  const roleDemo = demoAccounts.find((a) => a.role === role);

  function fillDemo() {
    if (roleDemo) {
      setEmail(roleDemo.email);
      setPassword(roleDemo.passwordHint);
      setMode("login");
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Plotësoni email-in dhe fjalëkalimin.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await login(email.trim(), password);
      onSuccess(res.accessToken, res.user);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Gabim gjatë hyrjes.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError("Shkruani emrin e plotë (të paktën 2 karaktere).");
      return;
    }
    if (!email.trim()) {
      setError("Shkruani email-in.");
      return;
    }
    if (password.length < 6) {
      setError("Fjalëkalimi duhet të ketë të paktën 6 karaktere.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Fjalëkalimet nuk përputhen.");
      return;
    }
    if (!acceptTerms) {
      setError("Duhet të pranoni kushtet e përdorimit.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await registerParent({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      onSuccess(res.accessToken, res.user);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Gabim gjatë regjistrimit.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDemo() {
    setLoading(true);
    setError(null);
    try {
      const res = await demoLogin(role);
      onSuccess(res.accessToken, res.user);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "API nuk përgjigjet. Nis backend-in: cd backend && npm.cmd run start:dev",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {canRegister ? (
        <div
          className="flex rounded-xl bg-slate-100 p-1"
          role="tablist"
          aria-label="Lloji i hyrjes"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            onClick={() => setMode("login")}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              mode === "login"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            <Lock className="h-4 w-4" aria-hidden />
            Hyr
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "register"}
            onClick={() => setMode("register")}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              mode === "register"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            <UserPlus className="h-4 w-4" aria-hidden />
            Krijo llogari
          </button>
        </div>
      ) : (
        <h2 className="text-lg font-semibold text-slate-900">Hyr në llogari</h2>
      )}

      <p className="mt-3 text-sm text-slate-600">
        {mode === "login"
          ? "Përdorni email-in dhe fjalëkalimin tuaj."
          : "Regjistrohuni si prind për të ndjekur fëmijët tuaj."}
      </p>

      {mode === "login" ? (
        <form className="mt-5 space-y-4" onSubmit={(e) => void handleLogin(e)}>
          <Field label="Email" id="auth-email">
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                className="input pl-10"
                placeholder="emri@shembull.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>
          </Field>

          <Field label="Fjalëkalimi" id="auth-password">
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                className="input pl-10 pr-10"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Fsheh fjalëkalimin" : "Shfaq fjalëkalimin"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </Field>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Duke u lidhur…
              </>
            ) : (
              "Hyr"
            )}
          </button>
        </form>
      ) : (
        <form
          className="mt-5 space-y-4"
          onSubmit={(e) => void handleRegister(e)}
        >
          <Field label="Emri i plotë" id="auth-name">
            <div className="relative">
              <User
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                id="auth-name"
                type="text"
                autoComplete="name"
                className="input pl-10"
                placeholder="p.sh. Blerta Hoxha"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
              />
            </div>
          </Field>

          <Field label="Email" id="auth-reg-email">
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                id="auth-reg-email"
                type="email"
                autoComplete="email"
                className="input pl-10"
                placeholder="emri@shembull.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>
          </Field>

          <Field label="Fjalëkalimi" id="auth-reg-password">
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                id="auth-reg-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                className="input pl-10 pr-10"
                placeholder="Të paktën 6 karaktere"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Fsheh fjalëkalimin" : "Shfaq fjalëkalimin"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </Field>

          <Field label="Përsërit fjalëkalimin" id="auth-confirm">
            <input
              id="auth-confirm"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              className="input"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
            />
          </Field>

          <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              disabled={loading}
            />
            <span>
              Pranoj{" "}
              <span className="font-medium text-brand-700">
                kushtet e përdorimit
              </span>{" "}
              dhe politikën e privatësisë (version demo).
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Duke krijuar llogarinë…
              </>
            ) : (
              "Krijo llogari"
            )}
          </button>
        </form>
      )}

      {error ? (
        <p
          className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800 ring-1 ring-inset ring-rose-200"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-6 border-t border-slate-100 pt-5">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Demo (pa regjistrim)
        </p>
        <p className="mt-1 text-sm text-slate-600">
          {roleDemo
            ? `${roleDemo.email} · fjalëkalimi: ${roleDemo.passwordHint}`
            : "Llogari demo nga API"}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {roleDemo ? (
            <button
              type="button"
              className="btn-secondary text-sm"
              onClick={fillDemo}
              disabled={loading}
            >
              Plotëso demo
            </button>
          ) : null}
          <button
            type="button"
            className="btn-ghost text-sm"
            onClick={() => void handleDemo()}
            disabled={loading}
          >
            Hyr demo shpejt
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={onBack}
        className="mt-6 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        ← Ndrysho rolin
      </button>
    </div>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}
