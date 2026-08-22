import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

// Rendered per-request so new projects added from the admin dashboard are
// reachable immediately, and so the build doesn't need a live database.
export const dynamic = "force-dynamic";

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const project = await prisma.project.findUnique({ where: { slug: params.slug } });
  if (!project) notFound();

  return (
    <main className="section-shell max-w-3xl pt-32">
      <Link href="/#projects" className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-paper">
        <ArrowLeft size={14} /> back to projects
      </Link>

      <p className="path-label mb-2">~/portfolio/projects/{project.slug}.tsx</p>
      <h1 className="mb-2 font-mono text-3xl font-bold text-paper">{project.title}</h1>
      <p className="mb-6 text-muted">{project.summary}</p>

      <div className="relative mb-8 aspect-video overflow-hidden rounded-md border border-line">
        <Image src={project.coverImageUrl} alt={project.title} fill className="object-cover" priority />
      </div>

      <p className="whitespace-pre-line leading-relaxed text-paper/85">{project.details}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.techStack.map((t) => (
          <span key={t} className="rounded-sm border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-signal">
            Live site <ExternalLink size={14} />
          </a>
        )}
        {project.sourceUrl && (
          <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="btn-ghost">
            Source code <Github size={14} />
          </a>
        )}
      </div>
    </main>
  );
}
