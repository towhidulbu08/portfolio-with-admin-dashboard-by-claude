import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/requireAdmin";

// Public: the front end reads this straight from the database.
export async function GET() {
  const items = await prisma.certificate.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(items);
}

// Admin only: create from the dashboard.
export async function POST(req: NextRequest) {
  const unauthorized = requireAdmin();
  if (unauthorized) return unauthorized;

  const body = await req.json();
  const item = await prisma.certificate.create({ data: body });
  return NextResponse.json(item, { status: 201 });
}
