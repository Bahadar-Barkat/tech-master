import { NextResponse } from "next/server";
import { createSession, verifyAdminLogin } from "@/lib/auth";
import { hasDatabase } from "@/lib/db";

export async function POST(request: Request) {
  try {
    if (!hasDatabase()) {
      return NextResponse.json(
        { error: "Database is not connected yet. Add DATABASE_URL first." },
        { status: 503 },
      );
    }

    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const user = await verifyAdminLogin(email, password);
    if (!user) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    await createSession(user.id, user.email);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
