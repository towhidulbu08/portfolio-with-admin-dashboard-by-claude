type Exp = {
  id: string;
  role: string;
  organization: string;
  location?: string | null;
  startDate: Date | string;
  endDate?: Date | string | null;
  description: string;
  metrics: string[];
  techStack: string[];
};

function fmt(d: Date | string) {
  const date = new Date(d);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export default function Experience({ items }: { items: Exp[] }) {
  return (
    <section id="experience" className="section-shell border-b border-line">
      <p className="path-label mb-2">~/portfolio/experience.log</p>
      <h2 className="mb-12 font-mono text-2xl font-bold text-paper md:text-3xl">03 &nbsp;Experience</h2>

      <div className="relative border-l border-line pl-8">
        {items.map((item) => (
          <div key={item.id} className="relative mb-12 last:mb-0">
            <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2 border-signal bg-ink" />
            <p className="font-mono text-xs text-muted">
              commit &middot; {fmt(item.startDate)} — {item.endDate ? fmt(item.endDate) : "present"}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-paper">
              {item.role} <span className="text-muted">@ {item.organization}</span>
            </h3>
            {item.location && <p className="font-mono text-xs text-muted">{item.location}</p>}
            <p className="mt-3 max-w-2xl text-paper/85 leading-relaxed">{item.description}</p>

            {item.metrics?.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {item.metrics.map((m, i) => (
                  <li key={i} className="flex items-start gap-2 font-mono text-sm text-add">
                    <span>+</span>
                    <span className="text-paper/80">{m}</span>
                  </li>
                ))}
              </ul>
            )}

            {item.techStack?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.techStack.map((t) => (
                  <span key={t} className="rounded-sm border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}

        {items.length === 0 && <p className="font-mono text-sm text-muted">No experience entries yet — add some from the admin dashboard.</p>}
      </div>
    </section>
  );
}
