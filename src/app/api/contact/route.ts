import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email"),
  subject: z.string().optional(),
  message: z.string().min(1, "Message can't be empty"),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  const saved = await prisma.message.create({ data: parsed.data });

  // Optional: forward the message to your inbox via Resend if configured.
  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: process.env.CONTACT_TO_EMAIL,
        subject: `New message from ${parsed.data.name}`,
        text: `${parsed.data.message}\n\nFrom: ${parsed.data.name} <${parsed.data.email}>`,
      });
    } catch (err) {
      // Message is already saved in the database — email delivery failing shouldn't fail the request.
      console.error("Resend email failed:", err);
    }
  }

  return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
}
