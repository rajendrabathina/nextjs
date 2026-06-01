import { NextResponse } from "next/server";
import { login } from "@/lib/auth";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  const success = await login(email, password);

  if (success) {
    return NextResponse.json({ message: "Logged in successfully" });
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}
