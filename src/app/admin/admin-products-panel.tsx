"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { ProductCategoryKey } from "@/lib/products";

type AdminProduct = {
  id: string;
  name: string;
  description: string;
  image: string;
  category: ProductCategoryKey;
  quantity: number;
  price: number;
  sortOrder: number;
  active: boolean;
};

const TABS: Array<{ key: ProductCategoryKey; label: string }> = [
  { key: "LAPTOPS", label: "Laptops" },
  { key: "COMPUTERS", label: "Computers" },
  { key: "ACCESSORIES", label: "Accessories" },
  { key: "SPARE_PARTS", label: "Spare Parts" },
  { key: "DISPLAYS", label: "Displays" },
];

const emptyForm = {
  name: "",
  description: "",
  image: "",
  quantity: "0",
  price: "0",
  sortOrder: "0",
};

type Props = {
  email: string;
};

export function AdminProductsPanel({ email }: Props) {
  const router = useRouter();
  const [tab, setTab] = useState<ProductCategoryKey>("LAPTOPS");
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [uploading, setUploading] = useState(false);

  const filtered = useMemo(
    () => products.filter((p) => p.category === tab).sort((a, b) => a.sortOrder - b.sortOrder),
    [products, tab],
  );

  async function loadProducts() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not load products");
        return;
      }
      setProducts(data.products || []);
    } catch {
      setError("Could not load products");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadProducts();
  }, []);

  function startCreate() {
    setEditingId(null);
    setForm(emptyForm);
  }

  function startEdit(product: AdminProduct) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description || "",
      image: product.image,
      quantity: String(product.quantity ?? 0),
      price: String(product.price ?? 0),
      sortOrder: String(product.sortOrder ?? 0),
    });
  }

  async function onUpload(file: File | null) {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
        return;
      }
      setForm((prev) => ({ ...prev, image: data.url }));
    } catch {
      setError("Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
      category: tab,
      quantity: Number(form.quantity) || 0,
      price: Number(form.price) || 0,
      sortOrder: Number(form.sortOrder) || 0,
    };

    if (!payload.image) {
      setError("Please select an image from your gallery first.");
      setSaving(false);
      return;
    }

    try {
      const res = await fetch(
        editingId ? `/api/admin/products/${editingId}` : "/api/admin/products",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Save failed");
        return;
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadProducts();
    } catch {
      setError("Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(id: string, name: string) {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setError("");
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Delete failed");
        return;
      }
      if (editingId === id) startCreate();
      await loadProducts();
    } catch {
      setError("Delete failed");
    }
  }

  async function logout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
      <header className="mb-6 flex items-start justify-between gap-3 sm:mb-8 sm:items-center">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
            Admin Panel
          </p>
          <h1 className="text-2xl font-bold sm:text-3xl">Manage Products</h1>
          <p className="mt-1 truncate text-sm text-slate-500">{email}</p>
        </div>
        <button
          type="button"
          onClick={() => void logout()}
          className="shrink-0 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-700"
        >
          Log out
        </button>
      </header>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {TABS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              setTab(item.key);
              startCreate();
            }}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${
              tab === item.key
                ? "bg-orange-600 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[340px_1fr] lg:items-start">
        <form
          onSubmit={onSubmit}
          className="h-fit rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
        >
          <h2 className="text-lg font-bold">{editingId ? "Edit product" : "Add product"}</h2>
          <p className="mt-1 text-xs text-slate-500">
            Category: <strong>{TABS.find((t) => t.key === tab)?.label}</strong>
          </p>

          <div className="mt-4 space-y-3">
            <label className="block text-sm font-medium">
              Name
              <input
                required
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                placeholder="e.g. Business Laptop"
              />
            </label>

            <label className="block text-sm font-medium">
              Short description (optional)
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                placeholder="Shown on the public website under the product name"
              />
            </label>

            <label className="block text-sm font-medium">
              Price (PKR)
              <input
                type="number"
                min={0}
                step={1}
                value={form.price}
                onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                placeholder="e.g. 45000"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm font-medium">
                Quantity
                <input
                  type="number"
                  min={0}
                  value={form.quantity}
                  onChange={(e) => setForm((p) => ({ ...p, quantity: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                  placeholder="0"
                />
              </label>
              <label className="block text-sm font-medium">
                Sort order
                <input
                  type="number"
                  value={form.sortOrder}
                  onChange={(e) => setForm((p) => ({ ...p, sortOrder: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                />
              </label>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Product image</p>
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center hover:border-orange-400 hover:bg-orange-50/40">
                <span className="text-sm font-semibold text-slate-800">
                  {uploading ? "Uploading to Cloudinary…" : "Select from phone gallery"}
                </span>
                <span className="mt-1 text-xs text-slate-500">
                  JPG, PNG, WEBP or GIF — max 8MB
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  disabled={uploading}
                  onChange={(e) => {
                    void onUpload(e.target.files?.[0] || null);
                    e.target.value = "";
                  }}
                />
              </label>
              {/* Cloudinary URL is saved automatically — no manual paste needed */}
              <input type="hidden" value={form.image} required readOnly />
              {form.image ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.image}
                    alt="Preview"
                    className="h-full w-full object-contain p-2"
                  />
                </div>
              ) : (
                <p className="text-xs text-slate-500">No image selected yet.</p>
              )}
            </div>
          </div>

          {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

          <div className="mt-4 flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
            >
              {saving ? "Saving…" : editingId ? "Update" : "Add product"}
            </button>
            {editingId ? (
              <button
                type="button"
                onClick={startCreate}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
              >
                Cancel
              </button>
            ) : null}
          </div>
        </form>

        <section className="flex max-h-[min(70vh,720px)] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm sm:max-h-[min(75vh,780px)]">
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 sm:px-5 sm:py-4">
            <h2 className="text-lg font-bold">
              {TABS.find((t) => t.key === tab)?.label} ({filtered.length})
            </h2>
            <button
              type="button"
              onClick={startCreate}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold hover:bg-slate-50"
            >
              + New
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3 sm:px-5 sm:py-4">
            {loading ? (
              <p className="text-sm text-slate-500">Loading products…</p>
            ) : filtered.length === 0 ? (
              <p className="text-sm text-slate-500">
                No products in this tab yet. Add one on the left.
              </p>
            ) : (
              <ul className="space-y-3">
                {filtered.map((product) => (
                  <li
                    key={product.id}
                    className="flex gap-3 rounded-lg border border-slate-200 p-3"
                  >
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-md bg-slate-100">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold">{product.name}</p>
                      {product.description ? (
                        <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                          {product.description}
                        </p>
                      ) : null}
                      <p className="mt-1 text-[11px] text-slate-400">
                        Price: Rs {product.price ?? 0} · Qty: {product.quantity ?? 0} · Order:{" "}
                        {product.sortOrder}
                      </p>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(product)}
                          className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void onDelete(product.id, product.name)}
                          className="rounded-md border border-red-300 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
