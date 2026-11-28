"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import type { ServiceGallery } from "@/lib/site-config";

export function AdminServicesPanel() {
  const [galleries, setGalleries] = useState<ServiceGallery[] | null>(null);
  const [activeId, setActiveId] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch("/api/admin/service-galleries");
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Could not load services");
          return;
        }
        const list = (data.galleries || []) as ServiceGallery[];
        setGalleries(list);
        setActiveId(list[0]?.id || "");
      } catch {
        setError("Could not load services");
      }
    })();
  }, []);

  const active = useMemo(
    () => galleries?.find((g) => g.id === activeId) || galleries?.[0] || null,
    [galleries, activeId],
  );

  function updateDescription(imageIndex: number, description: string) {
    setGalleries((prev) => {
      if (!prev || !active) return prev;
      return prev.map((cat) => {
        if (cat.id !== active.id) return cat;
        return {
          ...cat,
          images: cat.images.map((img, i) =>
            i === imageIndex ? { ...img, description } : img,
          ),
        };
      });
    });
    setSaved(false);
  }

  async function onSave(e: FormEvent) {
    e.preventDefault();
    if (!galleries) return;
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      const res = await fetch("/api/admin/service-galleries", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ galleries }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Save failed");
        return;
      }
      setGalleries(data.galleries || galleries);
      setSaved(true);
    } catch {
      setError("Save failed");
    } finally {
      setSaving(false);
    }
  }

  if (!galleries) {
    return <p className="text-sm text-slate-500">{error || "Loading services…"}</p>;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div>
        <h2 className="text-lg font-bold sm:text-xl">Service descriptions</h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Edit the simple-English “What you get” text shown when a customer opens a service card.
          Images and categories stay as on the site — only descriptions here.
        </p>
      </div>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {saved ? <p className="text-sm text-green-700">Service descriptions saved.</p> : null}

      <form onSubmit={onSave} className="space-y-5">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <label className="block text-sm font-medium">
            Service category
            <select
              value={active?.id || ""}
              onChange={(e) => setActiveId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            >
              {galleries.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label} ({cat.images.length})
                </option>
              ))}
            </select>
          </label>
          {active ? (
            <p className="mt-2 text-sm text-slate-500">{active.hint}</p>
          ) : null}
        </div>

        {active ? (
          <div className="space-y-4">
            {active.images.map((img, index) => (
              <div
                key={`${active.id}-${img.slug || img.name}-${index}`}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 sm:h-28 sm:w-40">
                    <Image
                      src={img.image}
                      alt={img.name}
                      fill
                      className="object-cover"
                      sizes="160px"
                      unoptimized={img.image.includes("res.cloudinary.com")}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-bold">{img.name}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Page: /services/{active.id}/{img.slug}
                    </p>
                    <label className="mt-3 block text-sm font-medium">
                      Description (simple English)
                      <textarea
                        rows={4}
                        value={img.description || ""}
                        onChange={(e) => updateDescription(index, e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm leading-6"
                        placeholder="What the customer gets with this service…"
                      />
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60 sm:w-auto"
        >
          {saving ? "Saving…" : "Save service descriptions"}
        </button>
      </form>
    </div>
  );
}
