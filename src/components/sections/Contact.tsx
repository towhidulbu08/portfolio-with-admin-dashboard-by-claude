"use client";

import { useState, FormEvent } from "react";
import { Mail, Phone, MessageCircle, MapPin, Send, Loader2, Check } from "lucide-react";

type Props = {
  email: string;
  phone?: string | null;
  whatsapp?: string | null;
  location?: string | null;
};

export default function Contact({ email, phone, whatsapp, location }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = new FormData(e.currentTarget);
    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      subject: form.get("subject"),
      message: form.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }
      setStatus("sent");
      e.currentTarget.reset();
    } catch (err: any) {
      setStatus("error");
      setError(err.message);
    }
  }

  return (
    <section id="contact" className="section-shell">
      <p className="path-label mb-2">~/portfolio/contact.sh</p>
      <h2 className="mb-12 font-mono text-2xl font-bold text-paper md:text-3xl">07 &nbsp;Contact</h2>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          <a href={`mailto:${email}`} className="card flex items-center gap-3 p-4 hover:border-signal/40">
            <Mail size={18} className="text-signal" />
            <span className="text-sm text-paper/90">{email}</span>
          </a>
          {phone && (
            <a href={`tel:${phone}`} className="card flex items-center gap-3 p-4 hover:border-signal/40">
              <Phone size={18} className="text-signal" />
              <span className="text-sm text-paper/90">{phone}</span>
            </a>
          )}
          {whatsapp && (
            <a
              href={`https://wa.me/${whatsapp.replace(/[^\d]/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="card flex items-center gap-3 p-4 hover:border-signal/40"
            >
              <MessageCircle size={18} className="text-signal" />
              <span className="text-sm text-paper/90">WhatsApp</span>
            </a>
          )}
          {location && (
            <div className="card flex items-center gap-3 p-4">
              <MapPin size={18} className="text-signal" />
              <span className="text-sm text-paper/90">{location}</span>
            </div>
          )}
        </div>

        <form onSubmit={onSubmit} className="card space-y-4 p-6">
          <div>
            <label className="mb-1 block font-mono text-xs text-muted">name</label>
            <input name="name" required className="w-full rounded-sm border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-signal" />
          </div>
          <div>
            <label className="mb-1 block font-mono text-xs text-muted">email</label>
            <input type="email" name="email" required className="w-full rounded-sm border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-signal" />
          </div>
          <div>
            <label className="mb-1 block font-mono text-xs text-muted">subject (optional)</label>
            <input name="subject" className="w-full rounded-sm border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-signal" />
          </div>
          <div>
            <label className="mb-1 block font-mono text-xs text-muted">message</label>
            <textarea name="message" required rows={4} className="w-full rounded-sm border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-signal" />
          </div>

          <button type="submit" disabled={status === "loading"} className="btn-signal w-full justify-center disabled:opacity-60">
            {status === "loading" ? <Loader2 size={16} className="animate-spin" /> : status === "sent" ? <Check size={16} /> : <Send size={16} />}
            {status === "sent" ? "Message sent" : "Send message"}
          </button>

          {status === "error" && <p className="font-mono text-xs text-del">{error}</p>}
        </form>
      </div>
    </section>
  );
}
