"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Terminal, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Login failed");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ink px-6">
      <form onSubmit={onSubmit} className="card w-full max-w-sm p-7">
        <div className="mb-6 flex items-center gap-2 font-mono text-paper">
          <Terminal size={18} className="text-signal" />
          <span>admin login</span>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block font-mono text-xs text-muted">email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full rounded-sm border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-signal"
            />
          </div>
          <div>
            <label className="mb-1 block font-mono text-xs text-muted">password</label>
            <input
              type="password"
              name="password"
              required
              className="w-full rounded-sm border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-signal"
            />
          </div>
        </div>

        {error && <p className="mt-3 font-mono text-xs text-del">{error}</p>}

        <button type="submit" disabled={loading} className="btn-signal mt-6 w-full justify-center disabled:opacity-60">
          {loading ? <Loader2 size={16} className="animate-spin" /> : "Sign in"}
        </button>
      </form>
    </main>
  );
}
