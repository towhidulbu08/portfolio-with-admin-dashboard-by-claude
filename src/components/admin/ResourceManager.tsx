"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";

export type FieldType = "text" | "textarea" | "number" | "checkbox" | "tags" | "date" | "select";

export type FieldConfig = {
  name: string;
  label: string;
  type: FieldType;
  options?: string[]; // for select
  required?: boolean;
  placeholder?: string;
};

type Props = {
  title: string;
  apiPath: string; // e.g. "/api/skills"
  columns: string[]; // fields to show in the table
  fields: FieldConfig[]; // fields to show in the add/edit form
};

export default function ResourceManager({ title, apiPath, columns, fields }: Props) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    const res = await fetch(apiPath, { cache: "no-store" });
    const data = await res.json();
    setItems(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiPath]);

  function openNew() {
    setEditing(null);
    setFormOpen(true);
    setError("");
  }

  function openEdit(item: any) {
    setEditing(item);
    setFormOpen(true);
    setError("");
  }

  async function onDelete(id: string) {
    if (!confirm("Delete this item? This can't be undone.")) return;
    await fetch(`${apiPath}/${id}`, { method: "DELETE" });
    load();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const payload: Record<string, any> = {};

    for (const f of fields) {
      const raw = form.get(f.name);
      if (f.type === "checkbox") {
        payload[f.name] = form.get(f.name) === "on";
      } else if (f.type === "number") {
        payload[f.name] = raw ? Number(raw) : 0;
      } else if (f.type === "tags") {
        payload[f.name] = raw
          ? String(raw)
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [];
      } else if (f.type === "date") {
        payload[f.name] = raw ? new Date(String(raw)).toISOString() : null;
      } else {
        payload[f.name] = raw ? String(raw) : "";
      }
    }

    try {
      const res = await fetch(editing ? `${apiPath}/${editing.id}` : apiPath, {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Save failed");
      }
      setFormOpen(false);
      load();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function displayValue(v: any) {
    if (Array.isArray(v)) return v.join(", ");
    if (typeof v === "boolean") return v ? "yes" : "no";
    if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}T/.test(v)) return new Date(v).toLocaleDateString();
    return String(v ?? "");
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h1 className="font-mono text-xl font-semibold text-paper">{title}</h1>
        <button onClick={openNew} className="btn-signal !py-1.5 !text-xs">
          <Plus size={14} /> Add new
        </button>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 font-mono text-sm text-muted">
          <Loader2 className="animate-spin" size={16} /> Loading…
        </div>
      ) : items.length === 0 ? (
        <p className="font-mono text-sm text-muted">Nothing here yet. Click "Add new" to create the first entry.</p>
      ) : (
        <div className="overflow-x-auto rounded-md border border-line">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-ink-raised">
                {columns.map((c) => (
                  <th key={c} className="whitespace-nowrap px-4 py-2.5 font-mono text-xs uppercase tracking-wide text-muted">
                    {c}
                  </th>
                ))}
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-line last:border-0 hover:bg-ink-raised/60">
                  {columns.map((c) => (
                    <td key={c} className="max-w-xs truncate px-4 py-2.5 text-paper/90">
                      {displayValue(item[c])}
                    </td>
                  ))}
                  <td className="px-4 py-2.5">
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={() => openEdit(item)} className="text-muted hover:text-signal" aria-label="Edit">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => onDelete(item.id)} className="text-muted hover:text-del" aria-label="Delete">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {formOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm" onClick={() => setFormOpen(false)}>
          <form
            onSubmit={onSubmit}
            onClick={(e) => e.stopPropagation()}
            className="card max-h-[85vh] w-full max-w-lg overflow-y-auto p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-mono text-lg font-semibold text-paper">{editing ? "Edit" : "Add"} {title.replace(/s$/, "")}</h2>
              <button type="button" onClick={() => setFormOpen(false)} className="text-muted hover:text-paper">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              {fields.map((f) => {
                const defaultVal = editing ? (Array.isArray(editing[f.name]) ? editing[f.name].join(", ") : editing[f.name]) : "";
                if (f.type === "checkbox") {
                  return (
                    <label key={f.name} className="flex items-center gap-2 font-mono text-sm text-paper">
                      <input type="checkbox" name={f.name} defaultChecked={!!editing?.[f.name]} className="accent-signal" />
                      {f.label}
                    </label>
                  );
                }
                if (f.type === "textarea") {
                  return (
                    <div key={f.name}>
                      <label className="mb-1 block font-mono text-xs text-muted">{f.label}</label>
                      <textarea
                        name={f.name}
                        required={f.required}
                        defaultValue={defaultVal}
                        rows={4}
                        placeholder={f.placeholder}
                        className="w-full rounded-sm border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-signal"
                      />
                    </div>
                  );
                }
                if (f.type === "select") {
                  return (
                    <div key={f.name}>
                      <label className="mb-1 block font-mono text-xs text-muted">{f.label}</label>
                      <select
                        name={f.name}
                        defaultValue={defaultVal || f.options?.[0]}
                        className="w-full rounded-sm border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-signal"
                      >
                        {f.options?.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }
                if (f.type === "date") {
                  const dateVal = defaultVal ? new Date(defaultVal).toISOString().slice(0, 10) : "";
                  return (
                    <div key={f.name}>
                      <label className="mb-1 block font-mono text-xs text-muted">{f.label}</label>
                      <input
                        type="date"
                        name={f.name}
                        required={f.required}
                        defaultValue={dateVal}
                        className="w-full rounded-sm border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-signal"
                      />
                    </div>
                  );
                }
                return (
                  <div key={f.name}>
                    <label className="mb-1 block font-mono text-xs text-muted">
                      {f.label} {f.type === "tags" && <span className="text-muted/70">(comma separated)</span>}
                    </label>
                    <input
                      type={f.type === "number" ? "number" : "text"}
                      name={f.name}
                      required={f.required}
                      defaultValue={defaultVal}
                      placeholder={f.placeholder}
                      className="w-full rounded-sm border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-signal"
                    />
                  </div>
                );
              })}
            </div>

            {error && <p className="mt-3 font-mono text-xs text-del">{error}</p>}

            <button type="submit" disabled={saving} className="btn-signal mt-6 w-full justify-center disabled:opacity-60">
              {saving ? <Loader2 size={16} className="animate-spin" /> : editing ? "Save changes" : "Create"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
