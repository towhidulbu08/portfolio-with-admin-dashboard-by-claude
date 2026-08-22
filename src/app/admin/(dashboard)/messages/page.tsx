"use client";

import { useEffect, useState } from "react";
import { Loader2, Mail, MailOpen, Trash2 } from "lucide-react";

type Message = {
  id: string;
  name: string;
  email: string;
  subject?: string | null;
  message: string;
  read: boolean;
  createdAt: string;
};

export default function MessagesAdmin() {
  const [items, setItems] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/messages", { cache: "no-store" });
    const data = await res.json();
    setItems(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleRead(m: Message) {
    await fetch(`/api/messages/${m.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: !m.read }),
    });
    load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this message?")) return;
    await fetch(`/api/messages/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <h1 className="mb-6 font-mono text-xl font-semibold text-paper">Messages</h1>

      {loading ? (
        <div className="flex items-center gap-2 font-mono text-sm text-muted">
          <Loader2 className="animate-spin" size={16} /> Loading…
        </div>
      ) : items.length === 0 ? (
        <p className="font-mono text-sm text-muted">No messages yet — they'll show up here when someone uses the contact form.</p>
      ) : (
        <div className="space-y-3">
          {items.map((m) => (
            <div key={m.id} className={`card p-4 ${!m.read ? "border-signal/40" : ""}`}>
              <div
                className="flex cursor-pointer items-start justify-between gap-4"
                onClick={() => setOpen(open === m.id ? null : m.id)}
              >
                <div className="flex items-start gap-3">
                  {m.read ? <MailOpen size={16} className="mt-1 text-muted" /> : <Mail size={16} className="mt-1 text-signal" />}
                  <div>
                    <p className="font-mono text-sm text-paper">
                      {m.name} <span className="text-muted">&lt;{m.email}&gt;</span>
                    </p>
                    {m.subject && <p className="text-sm text-muted">{m.subject}</p>}
                    <p className="mt-0.5 font-mono text-[11px] text-muted">{new Date(m.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleRead(m);
                    }}
                    className="font-mono text-xs text-muted hover:text-signal"
                  >
                    {m.read ? "Mark unread" : "Mark read"}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      remove(m.id);
                    }}
                    className="text-muted hover:text-del"
                    aria-label="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              {open === m.id && <p className="mt-3 whitespace-pre-line border-t border-line pt-3 text-sm text-paper/85">{m.message}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
