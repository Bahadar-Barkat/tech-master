"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { uploadAdminImage } from "@/lib/admin-upload";

type Member = {
  id: string;
  name: string;
  role: string;
  image: string;
  isOwner: boolean;
  sortOrder: number;
  active: boolean;
};

const empty = { name: "", role: "", image: "", isOwner: false, sortOrder: "0" };

export function AdminTeamPanel() {
  const [members, setMembers] = useState<Member[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [ownerWarnOpen, setOwnerWarnOpen] = useState(false);
  const [ownerWarnName, setOwnerWarnName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/team");
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not load team");
        return;
      }
      setMembers(data.members || []);
    } catch {
      setError("Could not load team");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm(empty);
    setError("");
    setModalOpen(true);
  }

  function openEdit(member: Member) {
    setEditingId(member.id);
    setForm({
      name: member.name,
      role: member.role,
      image: member.image,
      isOwner: member.isOwner,
      sortOrder: String(member.sortOrder),
    });
    setError("");
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
    setForm(empty);
    setError("");
  }

  function otherActiveOwner() {
    return members.find(
      (m) => m.active && m.isOwner && (!editingId || m.id !== editingId),
    );
  }

  function onOwnerCheckbox(checked: boolean) {
    if (!checked) {
      setForm((p) => ({ ...p, isOwner: false }));
      return;
    }
    const existing = otherActiveOwner();
    if (existing) {
      setOwnerWarnName(existing.name);
      setOwnerWarnOpen(true);
      return;
    }
    setForm((p) => ({ ...p, isOwner: true }));
  }

  async function uploadImage(file: File) {
    setUploading(true);
    setError("");
    try {
      const data = await uploadAdminImage(file, "team");
      setForm((p) => ({ ...p, image: data.url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.image) {
      setError("Upload a Cloudinary image first.");
      return;
    }

    if (form.isOwner) {
      const existing = otherActiveOwner();
      if (existing) {
        setOwnerWarnName(existing.name);
        setOwnerWarnOpen(true);
        return;
      }
    }

    setSaving(true);
    setError("");
    try {
      const payload = {
        name: form.name,
        role: form.role,
        image: form.image,
        isOwner: form.isOwner,
        sortOrder: Number(form.sortOrder) || 0,
      };
      const res = await fetch(editingId ? `/api/admin/team/${editingId}` : "/api/admin/team", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.code === "OWNER_EXISTS") {
          setOwnerWarnName(data.ownerName || "the current owner");
          setOwnerWarnOpen(true);
          return;
        }
        setError(data.error || "Save failed");
        return;
      }
      closeModal();
      await load();
    } catch {
      setError("Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function hideMember(id: string) {
    await fetch(`/api/admin/team/${id}`, { method: "DELETE" });
    if (editingId === id) closeModal();
    await load();
  }

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold sm:text-xl">Team members</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Only one Owner can be marked. That person stays centered on the website.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
        >
          + Add member
        </button>
      </div>

      {error && !modalOpen ? <p className="mb-3 text-sm text-red-600">{error}</p> : null}

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        {loading ? <p className="text-sm text-slate-500">Loading…</p> : null}
        <div className="space-y-3">
          {members
            .filter((m) => m.active)
            .map((member) => (
              <div key={member.id} className="flex gap-3 rounded-lg border border-slate-200 p-3">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-md bg-slate-100">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-contain p-1"
                    unoptimized
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">
                    {member.name}{" "}
                    {member.isOwner ? <span className="text-orange-600">· Owner</span> : null}
                  </p>
                  <p className="text-sm text-slate-500">{member.role}</p>
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white"
                      onClick={() => openEdit(member)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="rounded-md border border-red-300 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                      onClick={() => void hideMember(member.id)}
                    >
                      Hide
                    </button>
                  </div>
                </div>
              </div>
            ))}
          {!loading && members.filter((m) => m.active).length === 0 ? (
            <p className="text-sm text-slate-500">No team members yet.</p>
          ) : null}
        </div>
      </div>

      <Dialog
        open={modalOpen}
        onOpenChange={(open) => {
          if (!open) closeModal();
          else setModalOpen(true);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit team member" : "Add team member"}</DialogTitle>
            <DialogDescription>
              {editingId
                ? "Updating the selected team member."
                : "Images upload to Cloudinary and the URL is saved in the database."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={onSubmit} className="space-y-3">
            <label className="block text-sm font-medium">
              Name
              <input
                required
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="block text-sm font-medium">
              Specialty / role
              <input
                value={form.role}
                onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                placeholder="e.g. Laptop Technician"
              />
            </label>
            <label className="block text-sm font-medium">
              Sort order
              <input
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm((p) => ({ ...p, sortOrder: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={form.isOwner}
                onChange={(e) => onOwnerCheckbox(e.target.checked)}
              />
              Owner (centered in team section)
            </label>
            <div>
              <p className="text-sm font-medium">Photo (Cloudinary)</p>
              <input
                type="file"
                accept="image/*"
                className="mt-1 block w-full text-sm"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void uploadImage(file);
                }}
              />
              {uploading ? <p className="mt-1 text-xs text-slate-500">Uploading…</p> : null}
              {form.image ? (
                <div className="relative mt-2 aspect-[3/4] w-28 overflow-hidden rounded-lg border bg-slate-50">
                  <Image src={form.image} alt="" fill className="object-contain p-1" unoptimized />
                </div>
              ) : null}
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
                {saving ? "Saving…" : editingId ? "Update member" : "Add member"}
              </button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={ownerWarnOpen} onOpenChange={setOwnerWarnOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Owner already set</DialogTitle>
            <DialogDescription>
              Only one owner is allowed. Please edit{" "}
              <strong className="text-foreground">{ownerWarnName || "the current owner"}</strong>{" "}
              first and uncheck <strong className="text-foreground">Owner</strong>, then mark this
              member as owner.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <button
              type="button"
              onClick={() => setOwnerWarnOpen(false)}
              className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
            >
              Got it
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
