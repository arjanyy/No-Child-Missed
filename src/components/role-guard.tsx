"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/store";
import { Role } from "@/lib/types";

export function RoleGuard({
  allow,
  children,
}: {
  allow: Role[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const role = useSession((s) => s.role);

  useEffect(() => {
    if (!role) {
      router.replace("/login");
      return;
    }
    if (!allow.includes(role)) {
      router.replace("/login");
    }
  }, [role, allow, router]);

  if (!role || !allow.includes(role)) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="card p-8 text-center text-sm text-slate-600">
          Po ridrejtohet te hyrja…
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
