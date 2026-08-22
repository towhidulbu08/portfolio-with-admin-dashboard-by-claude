import { redirect } from "next/navigation";
import { getSessionFromCookies } from "@/lib/auth";
import Sidebar from "@/components/admin/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = getSessionFromCookies();
  if (!session) redirect("/admin/login");

  return (
    <div className="flex min-h-screen bg-ink">
      <Sidebar name={session.name} />
      <main className="flex-1 overflow-x-hidden px-8 py-8">{children}</main>
    </div>
  );
}
