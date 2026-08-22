import { Layers, Code2, Palette, Wrench } from "lucide-react";

const ICONS: Record<string, any> = { layers: Layers, "code-2": Code2, palette: Palette };

type Service = { id: string; title: string; description: string; icon: string };

export default function Services({ services }: { services: Service[] }) {
  return (
    <section id="services" className="section-shell border-b border-line">
      <p className="path-label mb-2">~/portfolio/services.ts</p>
      <h2 className="mb-12 font-mono text-2xl font-bold text-paper md:text-3xl">06 &nbsp;Services</h2>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {services.map((s) => {
          const Icon = ICONS[s.icon] || Wrench;
          return (
            <div key={s.id} className="card p-6 transition-colors hover:border-signal/40">
              <Icon size={22} className="text-signal" />
              <h3 className="mt-4 font-semibold text-paper">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
            </div>
          );
        })}
        {services.length === 0 && <p className="font-mono text-sm text-muted">No services added yet.</p>}
      </div>
    </section>
  );
}
