"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ExternalLink, Github, ArrowUpRight } from "lucide-react";

export type ProjectItem = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  details: string;
  coverImageUrl: string;
  techStack: string[];
  liveUrl?: string | null;
  sourceUrl?: string | null;
  status: string;
};

export default function Projects({ projects }: { projects: ProjectItem[] }) {
  const [active, setActive] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="section-shell border-b border-line">
      <p className="path-label mb-2">~/portfolio/projects/</p>
      <h2 className="mb-12 font-mono text-2xl font-bold text-paper md:text-3xl">04 &nbsp;Projects</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <div key={p.id} className="card group overflow-hidden">
            <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
              <Image
                src={p.coverImageUrl}
                alt={p.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <span className="absolute right-3 top-3 rounded-sm border border-line bg-ink/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-add backdrop-blur">
                {p.status}
              </span>
            </div>

            <div className="p-5">
              <h3 className="text-lg font-semibold text-paper">{p.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{p.summary}</p>

              <div className="mt-3 flex flex-wrap gap-2">
                {p.techStack.slice(0, 5).map((t) => (
                  <span key={t} className="rounded-sm border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button onClick={() => setActive(p)} className="btn-ghost !py-1.5 !text-xs">
                  Details
                </button>
                <Link href={`/projects/${p.slug}`} className="btn-ghost !py-1.5 !text-xs">
                  Full page <ArrowUpRight size={13} />
                </Link>
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn-signal !py-1.5 !text-xs">
                    Live <ExternalLink size={13} />
                  </a>
                )}
                {p.sourceUrl && (
                  <a href={p.sourceUrl} target="_blank" rel="noreferrer" className="text-muted hover:text-paper" aria-label="Source code">
                    <Github size={18} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}

        {projects.length === 0 && <p className="font-mono text-sm text-muted">No projects yet — add some from the admin dashboard.</p>}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <div
            className="card max-h-[85vh] w-full max-w-2xl overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold text-paper">{active.title}</h3>
              <button onClick={() => setActive(null)} aria-label="Close" className="text-muted hover:text-paper">
                <X size={20} />
              </button>
            </div>
            <div className="relative mb-4 aspect-video overflow-hidden rounded-sm border border-line">
              <Image src={active.coverImageUrl} alt={active.title} fill className="object-cover" />
            </div>
            <p className="whitespace-pre-line text-paper/85 leading-relaxed">{active.details}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {active.techStack.map((t) => (
                <span key={t} className="rounded-sm border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {active.liveUrl && (
                <a href={active.liveUrl} target="_blank" rel="noreferrer" className="btn-signal">
                  Live site <ExternalLink size={14} />
                </a>
              )}
              {active.sourceUrl && (
                <a href={active.sourceUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                  Source code <Github size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
