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
      await prisma.teamMember.updateMany({ data: { isOwner: false } });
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
    console.error(error);
    return NextResponse.json({ error: "Could not create team member." }, { status: 500 });
  }
}
