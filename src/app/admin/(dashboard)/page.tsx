import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminOverview() {
  const [skills, experience, projects, education, certificates, services, unreadMessages] = await Promise.all([
    prisma.skill.count(),
    prisma.experience.count(),
    prisma.project.count(),
    prisma.education.count(),
    prisma.certificate.count(),
    prisma.service.count(),
    prisma.message.count({ where: { read: false } }),
  ]);

  const cards = [
    { label: "Skills", value: skills, href: "/admin/skills" },
    { label: "Experience", value: experience, href: "/admin/experience" },
    { label: "Projects", value: projects, href: "/admin/projects" },
    { label: "Education", value: education, href: "/admin/education" },
    { label: "Certificates", value: certificates, href: "/admin/certificates" },
    { label: "Services", value: services, href: "/admin/services" },
    { label: "Unread messages", value: unreadMessages, href: "/admin/messages" },
  ];

  return (
    <div>
      <h1 className="mb-1 font-mono text-xl font-semibold text-paper">Overview</h1>
      <p className="mb-8 font-mono text-xs text-muted">
        Everything here reads from and writes to Postgres — update it once and the live site reflects it on next load.
      </p>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="card p-5 transition-colors hover:border-signal/40">
            <p className="font-mono text-3xl font-bold text-signal">{c.value}</p>
            <p className="mt-1 font-mono text-xs text-muted">{c.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
