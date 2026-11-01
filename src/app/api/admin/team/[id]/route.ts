import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { hasDatabase, prisma, teamSelect } from "@/lib/db";
import { revalidateStorefront } from "@/lib/revalidate";

type Ctx = { params: Promise<{ id: string }> };

async function requireAdmin() {
  const session = await getSession();
  if (!session) return null;
  return session;
}

export async function PATCH(request: Request, context: Ctx) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) return NextResponse.json({ error: "Database not connected" }, { status: 503 });

  const { id } = await context.params;

  try {
    const existing = await prisma.teamMember.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!existing) {
      return NextResponse.json({ error: "Team member not found." }, { status: 404 });
    }

    const body = await request.json();
    const data: {
      name?: string;
      role?: string;
      image?: string;
      isOwner?: boolean;
      sortOrder?: number;
      active?: boolean;
    } = {};

    if (body.name != null) data.name = String(body.name).trim();
    if (body.role != null) data.role = String(body.role).trim();
    if (body.image != null) data.image = String(body.image).trim();
    if (body.sortOrder != null) data.sortOrder = Number(body.sortOrder) || 0;
    if (body.active != null) data.active = Boolean(body.active);
    if (body.isOwner != null) data.isOwner = Boolean(body.isOwner);

    if (data.name !== undefined && !data.name) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }
    if (data.image !== undefined && !data.image) {
      return NextResponse.json({ error: "Image is required." }, { status: 400 });
    }

    // Only one owner allowed — do not auto-clear; ask admin to uncheck the current owner first.
    if (data.isOwner === true) {
      const currentOwner = await prisma.teamMember.findFirst({
        where: { isOwner: true, active: true },
        select: { id: true, name: true },
      });
      if (currentOwner && currentOwner.id !== id) {
        return NextResponse.json(
          {
            error: `Only one owner is allowed. Please edit "${currentOwner.name}" first and uncheck Owner, then try again.`,
            code: "OWNER_EXISTS",
            ownerName: currentOwner.name,
            ownerId: currentOwner.id,
          },
          { status: 409 },
        );
      }
    }

    const member = await prisma.teamMember.update({
      where: { id },
      data,
      select: teamSelect,
    });

    revalidateStorefront();
    return NextResponse.json({ member });
  } catch (error) {
    console.error("[admin/team PATCH]", error);
    const message = error instanceof Error ? error.message : "Could not update team member.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: Ctx) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) return NextResponse.json({ error: "Database not connected" }, { status: 503 });

  const { id } = await context.params;

  try {
    await prisma.teamMember.update({
      where: { id },
      data: { active: false },
    });
    revalidateStorefront();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[admin/team DELETE]", error);
    return NextResponse.json({ error: "Could not hide team member." }, { status: 500 });
  }
}
