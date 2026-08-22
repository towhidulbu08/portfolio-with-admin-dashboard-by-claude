import { skillIconUrl } from "@/lib/skillIcon";

type Skill = { id: string; name: string; icon: string; category: string; level: number };

const CATEGORY_LABEL: Record<string, string> = {
  LANGUAGE: "languages",
  FRONTEND: "frontend",
  BACKEND: "backend",
  DATABASE: "database",
  TOOLING: "tooling",
  OTHER: "other",
};

export default function Stack({ skills }: { skills: Skill[] }) {
  const grouped = skills.reduce<Record<string, Skill[]>>((acc, s) => {
    (acc[s.category] ||= []).push(s);
    return acc;
  }, {});

  const order = ["LANGUAGE", "FRONTEND", "BACKEND", "DATABASE", "TOOLING", "OTHER"];

  return (
    <section id="stack" className="section-shell border-b border-line">
      <p className="path-label mb-2">~/portfolio/stack.json</p>
      <h2 className="mb-12 font-mono text-2xl font-bold text-paper md:text-3xl">02 &nbsp;Technical Stack</h2>

      <div className="space-y-10">
        {order
          .filter((cat) => grouped[cat]?.length)
          .map((cat) => (
            <div key={cat}>
              <p className="mb-4 font-mono text-xs uppercase tracking-wide text-muted">"{CATEGORY_LABEL[cat]}": [</p>
              <div className="flex flex-wrap gap-3 pl-4">
                {grouped[cat].map((s) => (
                  <div
                    key={s.id}
                    className="group flex items-center gap-2.5 rounded-md border border-line bg-ink-raised px-3.5 py-2.5 transition-colors hover:border-signal/50"
                    title={`${s.name} — ${s.level}%`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={skillIconUrl(s.icon)} alt={s.name} width={22} height={22} loading="lazy" />
                    <span className="font-mono text-sm text-paper/90">{s.name}</span>
                  </div>
                ))}
              </div>
              <p className="mt-2 pl-4 font-mono text-xs text-muted">]</p>
            </div>
          ))}
      </div>
    </section>
  );
}
