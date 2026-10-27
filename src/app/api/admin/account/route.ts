import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createSession, getSession } from "@/lib/auth";
import { hasDatabase, prisma } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) return NextResponse.json({ error: "Database not connected" }, { status: 503 });

  const user = await prisma.adminUser.findUnique({
    where: { id: session.sub },
    select: { id: true, email: true },
  });
  if (!user) return NextResponse.json({ error: "Admin not found" }, { status: 404 });

  return NextResponse.json({ email: user.email });
}

export async function PUT(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) return NextResponse.json({ error: "Database not connected" }, { status: 503 });

  try {
    const body = await request.json();
    const currentPassword = String(body.currentPassword || "");
    const newEmail = String(body.email || "")
      .trim()
      .toLowerCase();
    const newPassword = String(body.newPassword || "");
    const confirmPassword = String(body.confirmPassword || "");

    if (!currentPassword) {
      return NextResponse.json({ error: "Current password is required." }, { status: 400 });
    }
    if (!newEmail || !newEmail.includes("@")) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    }

    const user = await prisma.adminUser.findUnique({
      where: { id: session.sub },
      select: { id: true, email: true, passwordHash: true },
    });
    if (!user) return NextResponse.json({ error: "Admin not found" }, { status: 404 });

    const ok = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!ok) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 401 });
    }

    if (newPassword) {
      if (newPassword.length < 6) {
        return NextResponse.json(
          { error: "New password must be at least 6 characters." },
          { status: 400 },
        );
      }
      if (newPassword !== confirmPassword) {
        return NextResponse.json({ error: "New password confirmation does not match." }, { status: 400 });
      }
    }

    if (newEmail !== user.email) {
      const taken = await prisma.adminUser.findUnique({
        where: { email: newEmail },
        select: { id: true },
      });
      if (taken && taken.id !== user.id) {
        return NextResponse.json({ error: "That email is already in use." }, { status: 409 });
      }
    }

    const data: { email: string; passwordHash?: string } = { email: newEmail };
    if (newPassword) {
      data.passwordHash = await bcrypt.hash(newPassword, 12);
    }

    const updated = await prisma.adminUser.update({
      where: { id: user.id },
      data,
      select: { id: true, email: true },
    });

    await createSession(updated.id, updated.email);

    return NextResponse.json({
      ok: true,
      email: updated.email,
      passwordChanged: Boolean(newPassword),
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Could not update account." }, { status: 500 });
  }
}
