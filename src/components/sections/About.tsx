type Props = { aboutCurrent: string; aboutFuture: string; location?: string | null };

export default function About({ aboutCurrent, aboutFuture, location }: Props) {
  return (
    <section id="about" className="section-shell border-b border-line">
      <p className="path-label mb-2">~/portfolio/about.tsx</p>
      <h2 className="mb-12 font-mono text-2xl font-bold text-paper md:text-3xl">01 &nbsp;About</h2>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="card p-6">
          <p className="font-mono text-xs uppercase tracking-wide text-signal">// currently</p>
          <p className="mt-3 text-paper/90 leading-relaxed">{aboutCurrent}</p>
        </div>
        <div className="card p-6">
          <p className="font-mono text-xs uppercase tracking-wide text-add">// next</p>
          <p className="mt-3 text-paper/90 leading-relaxed">{aboutFuture}</p>
        </div>
      </div>

      {location && <p className="mt-8 font-mono text-xs text-muted">based in {location}</p>}
    </section>
  );
}
