import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { hasDatabase, prisma, teamSelect } from "@/lib/db";
import { revalidateStorefront } from "@/lib/revalidate";

async function requireAdmin() {
  const session = await getSession();
  if (!session) return null;
  return session;
}

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) return NextResponse.json({ error: "Database not connected" }, { status: 503 });

  const members = await prisma.teamMember.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: teamSelect,
  });
  return NextResponse.json({ members });
}

export async function POST(request: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDatabase()) return NextResponse.json({ error: "Database not connected" }, { status: 503 });

  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const role = String(body.role || "").trim();
    const image = String(body.image || "").trim();
    const isOwner = Boolean(body.isOwner);
    const sortOrder = Number(body.sortOrder) || 0;

    if (!name || !image) {
      return NextResponse.json({ error: "Name and image are required." }, { status: 400 });
    }

    if (isOwner) {
      const currentOwner = await prisma.teamMember.findFirst({
        where: { isOwner: true, active: true },
        select: { id: true, name: true },
      });
      if (currentOwner) {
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

    const member = await prisma.teamMember.create({
      data: {
        name,
        role,
        image,
        isOwner,
        sortOrder,
        active: true,
      },
      select: teamSelect,
    });

    revalidateStorefront();
    return NextResponse.json({ member }, { status: 201 });
  } catch (error) {
    console.error("[admin/team POST]", error);
    const message = error instanceof Error ? error.message : "Could not create team member.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
