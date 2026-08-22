"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  User,
  Sparkles,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Wrench,
  Mail,
  LogOut,
  ExternalLink,
} from "lucide-react";

const LINKS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/profile", label: "Profile", icon: User },
  { href: "/admin/skills", label: "Skills", icon: Sparkles },
  { href: "/admin/experience", label: "Experience", icon: Briefcase },
  { href: "/admin/projects", label: "Projects", icon: FolderGit2 },
  { href: "/admin/education", label: "Education", icon: GraduationCap },
  { href: "/admin/certificates", label: "Certificates", icon: GraduationCap },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/messages", label: "Messages", icon: Mail },
];

export default function Sidebar({ name }: { name: string }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-r border-line bg-ink-raised">
      <div className="border-b border-line px-5 py-5">
        <p className="font-mono text-xs text-muted">signed in as</p>
        <p className="truncate font-mono text-sm text-paper">{name}</p>
      </div>

      <nav className="flex-1 space-y-0.5 px-3 py-4">
        {LINKS.map((l) => {
          const active = pathname === l.href;
          const Icon = l.icon;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-2.5 rounded-sm px-3 py-2 font-mono text-sm transition-colors ${
                active ? "bg-signal/10 text-signal" : "text-muted hover:bg-ink hover:text-paper"
              }`}
            >
              <Icon size={16} />
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-line p-3">
        <Link href="/" target="_blank" className="flex items-center gap-2.5 rounded-sm px-3 py-2 font-mono text-sm text-muted hover:bg-ink hover:text-paper">
          <ExternalLink size={16} /> View site
        </Link>
        <button onClick={logout} className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2 font-mono text-sm text-muted hover:bg-ink hover:text-del">
          <LogOut size={16} /> Log out
        </button>
      </div>
    </aside>
  );
}
