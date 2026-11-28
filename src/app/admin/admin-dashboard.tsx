"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminProductsPanel } from "./admin-products-panel";
import { AdminTeamPanel } from "./admin-team-panel";
import { AdminSettingsPanel } from "./admin-settings-panel";
import { AdminServicesPanel } from "./admin-services-panel";

type Tab = "products" | "services" | "team" | "settings";

const NAV: Array<{ key: Tab; label: string }> = [
  { key: "products", label: "Products" },
  { key: "services", label: "Services" },
  { key: "team", label: "Team" },
  { key: "settings", label: "Settings" },
];

export function AdminDashboard({ email }: { email: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("products");

  async function logout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-svh">
      <nav className="admin-topnav">
        <div className="admin-topnav-inner">
          <div className="admin-topnav-brand">
            <div className="flex min-w-0 items-center gap-3">
              <span className="admin-topnav-mark">TECH</span>
              <div className="min-w-0">
                <p className="admin-topnav-title">Admin panel</p>
                <p className="admin-topnav-email">{email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => void logout()}
              className="admin-logout-btn admin-logout-btn-mobile"
            >
              Log out
            </button>
          </div>

          <div className="admin-topnav-tabs">
            {NAV.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`admin-topnav-tab${tab === item.key ? " admin-topnav-tab-active" : ""}`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => void logout()}
              className="admin-logout-btn admin-logout-btn-desktop"
            >
              Log out
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
        {tab === "products" ? <AdminProductsPanel email={email} embedded /> : null}
        {tab === "services" ? <AdminServicesPanel /> : null}
        {tab === "team" ? <AdminTeamPanel /> : null}
        {tab === "settings" ? <AdminSettingsPanel /> : null}
      </main>
    </div>
  );
}
