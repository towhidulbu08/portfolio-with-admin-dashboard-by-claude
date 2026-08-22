import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/requireAdmin";

export async function GET() {
  const profile = await prisma.profile.findFirst();
  return NextResponse.json(profile);
}

// Admin only: edit hero/about copy, contact info, and resume link from the dashboard.
export async function PUT(req: NextRequest) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;

  const body = await req.json();
  const existing = await prisma.profile.findFirst();

  const profile = existing
    ? await prisma.profile.update({ where: { id: existing.id }, data: body })
    : await prisma.profile.create({ data: body });

  return NextResponse.json(profile);
}
