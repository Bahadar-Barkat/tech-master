"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { uploadAdminVideo } from "@/lib/admin-upload";
import { defaultSiteConfig } from "@/lib/site-config";

type SettingsForm = {
  name: string;
  phone1: string;
  phone2: string;
  phone3: string;
  whatsappNumber: string;
  address: string;
  mapsHref: string;
  directionsHref: string;
  mapsEmbedSrc: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  highlight1: string;
  highlight2: string;
  highlight3: string;
  ownerIntroVideoUrl: string;
};

function PasswordField({
  label,
  value,
  onChange,
  required,
  disabled,
  autoComplete,
  placeholder,
}: {
  label: React.ReactNode;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  autoComplete?: string;
  placeholder?: string;
}) {
  const [show, setShow] = useState(false);

  return (
    <label className="block text-sm font-medium">
      {label}
      <span className="relative mt-1 block">
        <input
          type={show ? "text" : "password"}
          required={required}
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 pr-10 disabled:bg-slate-50"
          autoComplete={autoComplete}
          placeholder={placeholder}
        />
        <button
          type="button"
          disabled={disabled}
          onClick={() => setShow((v) => !v)}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-slate-800 disabled:opacity-40"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </span>
    </label>
  );
}

const INTRO_COPY = (() => {
  const d = defaultSiteConfig();
  return { title: d.ownerIntroTitle, subtitle: d.ownerIntroSubtitle };
})();

/** Must stay outside the panel — defining it inside remounts inputs on every keystroke and jumps scroll. */
function SettingsBlock({
  step,
  title,
  hint,
  children,
}: {
  step: string;
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-orange-600 text-sm font-bold text-white">
          {step}
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold sm:text-lg">{title}</h3>
          <p className="mt-0.5 text-sm text-slate-500">{hint}</p>
        </div>
      </div>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function AdminVideoPreview({ src }: { src: string }) {
  const [aspect, setAspect] = useState<number | null>(null);
  const isPortrait = aspect != null && aspect < 0.9;

  return (
    <div
      className={`overflow-hidden rounded-lg border border-slate-200 bg-black ${
        isPortrait ? "mx-auto max-w-[240px]" : "w-full"
      }`}
      style={aspect ? { aspectRatio: `${aspect}` } : { aspectRatio: "16 / 9" }}
    >
      <video
        src={src}
        className="h-full w-full object-contain"
        controls
        preload="metadata"
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (el.videoWidth > 0 && el.videoHeight > 0) {
            setAspect(el.videoWidth / el.videoHeight);
          }
        }}
      />
    </div>
  );
}

export function AdminSettingsPanel() {
  const router = useRouter();
  const [form, setForm] = useState<SettingsForm | null>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingSite, setSavingSite] = useState(false);
  const [savingLogin, setSavingLogin] = useState(false);
  const [error, setError] = useState("");
  const [loginError, setLoginError] = useState("");
  const [savedSite, setSavedSite] = useState(false);
  const [savedLogin, setSavedLogin] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);

  useEffect(() => {
    void (async () => {
      try {
        const [settingsRes, accountRes] = await Promise.all([
          fetch("/api/admin/settings"),
          fetch("/api/admin/account"),
        ]);
        const settingsData = await settingsRes.json();
        const accountData = await accountRes.json();

        if (!settingsRes.ok) {
          setError(settingsData.error || "Could not load settings");
          return;
        }

        const s = settingsData.settings;
        setForm({
          name: s.name || "",
          phone1: s.phone1 || "",
          phone2: s.phone2 || "",
          phone3: s.phone3 || "",
          whatsappNumber: s.whatsappNumber || "",
          address: s.address || "",
          mapsHref: s.mapsHref || "",
          directionsHref: s.directionsHref || "",
          mapsEmbedSrc: s.mapsEmbedSrc || "",
          heroEyebrow: s.heroEyebrow || "",
          heroTitle: s.heroTitle || "",
          heroSubtitle: s.heroSubtitle || "",
          highlight1: s.highlight1 || "",
          highlight2: s.highlight2 || "",
          highlight3: s.highlight3 || "",
          ownerIntroVideoUrl: s.ownerIntroVideoUrl || "",
        });

        if (accountRes.ok) {
          setLoginEmail(accountData.email || "");
        }
      } catch {
        setError("Could not load settings");
      }
    })();
  }, []);

  async function onSaveSite(e: FormEvent) {
    e.preventDefault();
    if (!form) return;
    setSavingSite(true);
    setSavedSite(false);
    setError("");
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          ownerIntroTitle: INTRO_COPY.title,
          ownerIntroSubtitle: INTRO_COPY.subtitle,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Save failed");
        return;
      }
      setSavedSite(true);
    } catch {
      setError("Save failed");
    } finally {
      setSavingSite(false);
    }
  }

  async function onSaveLogin(e: FormEvent) {
    e.preventDefault();
    setSavingLogin(true);
    setLoginError("");
    setSavedLogin(false);
    try {
      const res = await fetch("/api/admin/account", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail,
          currentPassword,
          newPassword,
          confirmPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Update failed");
        return;
      }
      setLoginEmail(data.email || loginEmail);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setSavedLogin(true);
      router.refresh();
    } catch {
      setLoginError("Update failed");
    } finally {
      setSavingLogin(false);
    }
  }

  if (!form) {
    return <p className="text-sm text-slate-500">{error || "Loading settings…"}</p>;
  }

  const field = (key: keyof SettingsForm, label: string, multiline = false) => (
    <label className="block text-sm font-medium">
      {label}
      {multiline ? (
        <textarea
          rows={3}
          value={form[key]}
          onChange={(e) => setForm((p) => (p ? { ...p, [key]: e.target.value } : p))}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
        />
      ) : (
        <input
          value={form[key]}
          onChange={(e) => setForm((p) => (p ? { ...p, [key]: e.target.value } : p))}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
        />
      )}
    </label>
  );

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h2 className="text-lg font-bold sm:text-xl">Settings</h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Each block is separate. Save website settings once after editing blocks 1–4. Login is
          saved separately.
        </p>
      </div>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {savedSite ? <p className="text-sm text-green-700">Website settings saved.</p> : null}

      <form onSubmit={onSaveSite} className="space-y-5">
        <SettingsBlock
          step="1"
          title="Hero section"
          hint="Homepage top banner text only (not images)."
        >
          {field("heroEyebrow", "Small top line (eyebrow)")}
          {field("heroTitle", "Main title (under Tech Master)")}
          {field("heroSubtitle", "Short description under title", true)}
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3">
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
              Trust lines (3 short points under hero)
            </p>
            <div className="space-y-3">
              {field("highlight1", "Trust line 1")}
              {field("highlight2", "Trust line 2")}
              {field("highlight3", "Trust line 3")}
            </div>
          </div>
        </SettingsBlock>

        <SettingsBlock
          step="2"
          title="Contact info"
          hint="Shop name, phones, WhatsApp and address used across the site."
        >
          {field("name", "Shop name")}
          <div className="grid gap-3 sm:grid-cols-2">
            {field("phone1", "Phone 1")}
            {field("phone2", "Phone 2")}
            {field("phone3", "Phone 3")}
            {field("whatsappNumber", "WhatsApp number")}
          </div>
          {field("address", "Address")}
        </SettingsBlock>

        <SettingsBlock
          step="3"
          title="Google Maps links"
          hint="Contact page map + Get directions buttons."
        >
          {field("mapsHref", "Google Maps place link")}
          {field("directionsHref", "Directions link")}
          {field("mapsEmbedSrc", "Map embed URL", true)}
        </SettingsBlock>

        <SettingsBlock
          step="4"
          title="Owner intro video"
          hint="Homepage under team. Title/intro are fixed. Any ratio OK (16:9, 9:16, square). Max 5 min / 100MB. Thumbnail = Owner photo."
        >
          <p className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">{INTRO_COPY.title}</span>
            <br />
            {INTRO_COPY.subtitle}
          </p>
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3">
            <p className="text-sm font-medium">Upload video (Cloudinary)</p>
            <input
              type="file"
              accept="video/mp4,video/webm,video/quicktime,video/*"
              className="mt-2 block w-full text-sm"
              disabled={uploadingVideo}
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (!file || !form) return;
                setUploadingVideo(true);
                setVideoProgress(0);
                setError("");
                void uploadAdminVideo(file, "intro", setVideoProgress)
                  .then((data) => {
                    setForm((p) => (p ? { ...p, ownerIntroVideoUrl: data.url } : p));
                  })
                  .catch((err: unknown) => {
                    setError(err instanceof Error ? err.message : "Video upload failed");
                  })
                  .finally(() => {
                    setUploadingVideo(false);
                    setVideoProgress(0);
                  });
              }}
            />
            {uploadingVideo ? (
              <p className="mt-1 text-xs text-slate-500">Uploading… {videoProgress}%</p>
            ) : null}
            {form.ownerIntroVideoUrl ? (
              <div className="mt-3 space-y-2">
                <AdminVideoPreview src={form.ownerIntroVideoUrl} />
                <button
                  type="button"
                  className="text-sm font-semibold text-red-600"
                  onClick={() => setForm((p) => (p ? { ...p, ownerIntroVideoUrl: "" } : p))}
                >
                  Remove video
                </button>
              </div>
            ) : (
              <p className="mt-2 text-xs text-slate-500">No intro video uploaded yet.</p>
            )}
          </div>
        </SettingsBlock>

        <button
          type="submit"
          disabled={savingSite || uploadingVideo}
          className="w-full rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60 sm:w-auto"
        >
          {savingSite ? "Saving…" : "Save website settings (1–4)"}
        </button>
      </form>

      <form
        onSubmit={onSaveLogin}
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
      >
        <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-slate-800 text-sm font-bold text-white">
            5
          </span>
          <div className="min-w-0">
            <h3 className="text-base font-bold sm:text-lg">Admin login</h3>
            <p className="mt-0.5 text-sm text-slate-500">
              Change email/password here. Use the new details next time you log in. Saved
              separately from website settings.
            </p>
          </div>
        </div>

        <div className="space-y-3">

        {loginError ? <p className="text-sm text-red-600">{loginError}</p> : null}
        {savedLogin ? (
          <p className="text-sm text-green-700">
            Login updated. Next time open admin with the new email/password.
          </p>
        ) : null}

        <label className="block text-sm font-medium">
          Login email
          <input
            type="email"
            required
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            autoComplete="username"
          />
        </label>

        <PasswordField
          label="Current password"
          required
          value={currentPassword}
          onChange={setCurrentPassword}
          autoComplete="current-password"
        />

        <PasswordField
          label={
            <>
              New password <span className="font-normal text-slate-400">(optional)</span>
            </>
          }
          value={newPassword}
          onChange={setNewPassword}
          autoComplete="new-password"
          placeholder="Leave blank to keep current password"
        />

        <PasswordField
          label="Confirm new password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          autoComplete="new-password"
          disabled={!newPassword}
        />

        <button
          type="submit"
          disabled={savingLogin}
          className="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
        >
          {savingLogin ? "Saving…" : "Save login details"}
        </button>
        </div>
      </form>
    </div>
  );
}
