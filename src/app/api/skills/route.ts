import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/requireAdmin";

// Public: the front end reads the skill set straight from the database.
export async function GET() {
  const skills = await prisma.skill.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(skills);
}

// Admin only: add a new skill from the dashboard.
export async function POST(req: NextRequest) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;

  const body = await req.json();
  const skill = await prisma.skill.create({ data: body });
  return NextResponse.json(skill, { status: 201 });
}
