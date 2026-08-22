"use client";

import { useEffect, useState, FormEvent } from "react";
import { Loader2, Check } from "lucide-react";

const FIELDS: { name: string; label: string; type: "text" | "textarea" | "number"; span?: 2 }[] = [
  { name: "fullName", label: "Full name", type: "text" },
  { name: "title", label: "Title (e.g. Full Stack Developer)", type: "text" },
  { name: "tagline", label: "Hero tagline", type: "text", span: 2 },
  { name: "heroIntro", label: "Hero terminal intro (use \\n for new lines, lines starting with '>' are highlighted)", type: "textarea", span: 2 },
  { name: "aboutCurrent", label: "About — what you're currently doing", type: "textarea", span: 2 },
  { name: "aboutFuture", label: "About — future plans", type: "textarea", span: 2 },
  { name: "avatarUrl", label: "Avatar image URL", type: "text" },
  { name: "resumeUrl", label: "Resume file URL (downloadable)", type: "text" },
  { name: "yearsExperience", label: "Years of experience", type: "number" },
  { name: "email", label: "Email", type: "text" },
  { name: "phone", label: "Phone", type: "text" },
  { name: "whatsapp", label: "WhatsApp number", type: "text" },
  { name: "location", label: "Location", type: "text" },
  { name: "githubUrl", label: "GitHub URL", type: "text" },
  { name: "linkedinUrl", label: "LinkedIn URL", type: "text" },
  { name: "twitterUrl", label: "Twitter/X URL", type: "text" },
  { name: "websiteUrl", label: "Other website URL", type: "text" },
];

export default function ProfilePage() {
  const [data, setData] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then(setData);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    const form = new FormData(e.currentTarget);
    const payload: Record<string, any> = {};
    for (const f of FIELDS) {
      const raw = form.get(f.name);
      payload[f.name] = f.type === "number" ? Number(raw || 0) : String(raw || "");
    }
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const updated = await res.json();
    setData(updated);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  if (!data) {
    return (
      <div className="flex items-center gap-2 font-mono text-sm text-muted">
        <Loader2 className="animate-spin" size={16} /> Loading…
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 font-mono text-xl font-semibold text-paper">Profile</h1>
      <form onSubmit={onSubmit} className="card max-w-3xl p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <div key={f.name} className={f.span === 2 ? "sm:col-span-2" : ""}>
              <label className="mb-1 block font-mono text-xs text-muted">{f.label}</label>
              {f.type === "textarea" ? (
                <textarea
                  name={f.name}
                  defaultValue={data[f.name] ?? ""}
                  rows={3}
                  className="w-full rounded-sm border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-signal"
                />
              ) : (
                <input
                  type={f.type === "number" ? "number" : "text"}
                  name={f.name}
                  defaultValue={data[f.name] ?? ""}
                  className="w-full rounded-sm border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-signal"
                />
              )}
            </div>
          ))}
        </div>

        <button type="submit" disabled={saving} className="btn-signal mt-6 justify-center disabled:opacity-60">
          {saving ? <Loader2 size={16} className="animate-spin" /> : saved ? <Check size={16} /> : null}
          {saved ? "Saved" : "Save changes"}
        </button>
      </form>
    </div>
  );
}
