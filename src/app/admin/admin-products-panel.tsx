"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import type { ProductCategoryKey } from "@/lib/products";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { uploadAdminImage } from "@/lib/admin-upload";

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
  { key: "DISPLAYS", label: "LED TVs" },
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
  embedded?: boolean;
};

export function AdminProductsPanel({ embedded = false }: Props) {
  const [tab, setTab] = useState<ProductCategoryKey>("COMPUTERS");
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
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

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  }

  function openEdit(product: AdminProduct) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description || "",
      image: product.image,
      quantity: String(product.quantity ?? 0),
      price: String(product.price ?? 0),
      sortOrder: String(product.sortOrder ?? 0),
    });
    setError("");
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  async function onUpload(file: File | null) {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const data = await uploadAdminImage(file, "products");
      setForm((prev) => ({ ...prev, image: data.url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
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
      const isStaticEdit = editingId?.startsWith("static-") ?? false;
      const res = await fetch(
        editingId && !isStaticEdit ? `/api/admin/products/${editingId}` : "/api/admin/products",
        {
          method: editingId && !isStaticEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Save failed");
        return;
      }
      closeModal();
      await loadProducts();
    } catch {
      setError("Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function onToggleVisibility(product: AdminProduct) {
    if (
      product.active &&
      !window.confirm(`Hide "${product.name}" from the storefront? You can show it again later.`)
    ) {
      return;
    }
    setError("");
    try {
      const res = product.active
        ? await fetch(`/api/admin/products/${product.id}`, { method: "DELETE" })
        : await fetch(`/api/admin/products/${product.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ active: true }),
          });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not update product visibility");
        return;
      }
      if (editingId === product.id) closeModal();
      await loadProducts();
    } catch {
      setError("Could not update product visibility");
    }
  }

  return (
    <div className={embedded ? "" : "mx-auto max-w-6xl px-4 py-6 sm:py-8"}>
      <div className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold sm:text-xl">Manage products</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Pick a category, then use Edit to open the update form in a popup.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
        >
          + Add product
        </button>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {TABS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${
              tab === item.key
                ? "bg-slate-900 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {error && !modalOpen ? <p className="mb-3 text-sm text-red-600">{error}</p> : null}

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 sm:px-5">
          <h3 className="font-bold">
            {TABS.find((t) => t.key === tab)?.label} ({filtered.length})
          </h3>
        </div>

        <div className="max-h-[min(70vh,760px)] overflow-y-auto overscroll-contain p-4 sm:p-5">
          {loading ? (
            <p className="text-sm text-slate-500">Loading products…</p>
          ) : filtered.length === 0 ? (
            <p className="text-sm text-slate-500">
              No products in this category yet. Click “Add product”.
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
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate font-semibold">{product.name}</p>
                      {!product.active ? (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                          Hidden
                        </span>
                      ) : null}
                    </div>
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
                        onClick={() => openEdit(product)}
                        className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white"
                      >
                        Edit
                      </button>
                      {!product.id.startsWith("static-") ? (
                        <button
                          type="button"
                          onClick={() => void onToggleVisibility(product)}
                          className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                            product.active
                              ? "border-red-300 text-red-700 hover:bg-red-50"
                              : "border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                          }`}
                        >
                          {product.active ? "Hide" : "Show"}
                        </button>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <Dialog
        open={modalOpen}
        onOpenChange={(open) => {
          if (!open) closeModal();
          else setModalOpen(true);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit product" : "Add product"}</DialogTitle>
            <DialogDescription>
              Category: <strong>{TABS.find((t) => t.key === tab)?.label}</strong>
              {editingId ? " · Updating selected product" : " · Creating a new product"}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={onSubmit} className="space-y-3">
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
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-center hover:border-orange-400 hover:bg-orange-50/40">
                <span className="text-sm font-semibold text-slate-800">
                  {uploading ? "Uploading to Cloudinary…" : "Select from phone gallery"}
                </span>
                <span className="mt-1 text-xs text-slate-500">JPG, PNG, WEBP or GIF — max 8MB</span>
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
              {form.image ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={form.image} alt="Preview" className="h-full w-full object-contain p-2" />
                </div>
              ) : (
                <p className="text-xs text-slate-500">No image selected yet.</p>
              )}
            </div>

            {error ? <p className="text-sm text-red-600">{error}</p> : null}

            <DialogFooter>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || uploading}
                className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
              >
                {saving ? "Saving…" : editingId ? "Update product" : "Add product"}
              </button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
