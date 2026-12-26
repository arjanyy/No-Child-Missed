import type { Metadata, Viewport } from "next";
import "./globals.css";
import { TopBar } from "@/components/top-bar";
import { SimpleModeWrapper } from "@/components/simple-mode-wrapper";
import { MobileTabBar } from "@/components/mobile-tab-bar";
import { PwaRegister } from "@/components/pwa-register";

export const metadata: Metadata = {
  title: "No Child Missed — Sistem inteligjent për shëndetin preventiv të familjes",
  description:
    "Platformë e fuqizuar me AI për shëndetin parandalues të fëmijëve — për prindër, pediatër, infermierë dhe institucione të shëndetit publik.",
  applicationName: "No Child Missed",
  appleWebApp: {
    capable: true,
    title: "No Child Missed",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1d4ed8" },
    { media: "(prefers-color-scheme: dark)", color: "#1d4ed8" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sq">
      <body>
        <a href="#main" className="skip-link">
          Kalo te përmbajtja
        </a>
        <SimpleModeWrapper>
          <TopBar />
          <main
            id="main"
            className="min-h-[calc(100vh-64px)] pb-[max(env(safe-area-inset-bottom),0px)] md:pb-0"
          >
            {children}
          </main>
          <footer className="hidden border-t border-slate-200 bg-white md:block">
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <span>
                © {new Date().getFullYear()} No Child Missed — prototip për
                shëndetin preventiv të fëmijës.
              </span>
              <span>
                Ndihmon ndjekjen parandaluese — nuk zëvendëson mjekun.
              </span>
            </div>
          </footer>
          <MobileTabBar />
        </SimpleModeWrapper>
        <PwaRegister />
      </body>
    </html>
  );
}
