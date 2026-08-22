import { Download, ArrowDown } from "lucide-react";
import TypedIntro from "./TypedIntro";

type Props = {
  fullName: string;
  title: string;
  tagline: string;
  heroIntro: string;
  resumeUrl?: string | null;
  yearsExperience: number;
};

export default function Hero({ fullName, title, tagline, heroIntro, resumeUrl, yearsExperience }: Props) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid opacity-[0.15]" />
      <div className="section-shell relative flex min-h-[92vh] flex-col justify-center pt-20">
        <p className="path-label mb-4 animate-fadeUp">~/portfolio/hero.tsx</p>

        <h1 className="animate-fadeUp font-mono text-3xl font-bold leading-tight text-paper sm:text-5xl md:text-6xl" style={{ animationDelay: "80ms" }}>
          {fullName}
        </h1>
        <p className="mt-3 animate-fadeUp text-lg text-signal sm:text-xl" style={{ animationDelay: "160ms" }}>
          {title}
        </p>
        <p className="mt-2 max-w-xl animate-fadeUp text-muted" style={{ animationDelay: "220ms" }}>
          {tagline}
        </p>

        <div className="mt-8 max-w-2xl animate-fadeUp rounded-md border border-line bg-ink-raised p-5" style={{ animationDelay: "280ms" }}>
          <div className="mb-3 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-del/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-add/70" />
            <span className="ml-2 font-mono text-[11px] text-muted">terminal</span>
          </div>
          <TypedIntro text={heroIntro} />
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-4 animate-fadeUp" style={{ animationDelay: "340ms" }}>
          {resumeUrl ? (
            <a href={resumeUrl} download className="btn-signal">
              <Download size={16} /> Download résumé
            </a>
          ) : (
            <span className="btn-signal cursor-not-allowed opacity-50" title="Upload a resume from the admin dashboard">
              <Download size={16} /> Résumé coming soon
            </span>
          )}
          <a href="#projects" className="btn-ghost">
            View projects
          </a>
          <span className="font-mono text-xs text-muted">{yearsExperience}+ yrs shipping production code</span>
        </div>

        <a href="#about" className="mt-16 flex items-center gap-2 font-mono text-xs text-muted hover:text-paper" aria-label="Scroll to about section">
          <ArrowDown size={14} className="animate-bounce" /> scroll
        </a>
      </div>
    </section>
  );
}
