import { cookies } from "next/headers";

// Mock session type
export type Session = {
  user: {
    id: string;
    name: string;
    email: string;
  };
} | null;

// Mock getSession function (in real app, use NextAuth, Clerk, etc.)
export async function getSession(): Promise<Session> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session");
  
  if (!sessionCookie) {
    return null;
  }

  // In real app, validate and decode the session token
  return {
    user: {
      id: "1",
      name: "John Doe",
      email: "john@example.com"
    }
  };
}

// Mock login function
export async function login(email: string, password: string) {
  // In real app, validate credentials against database
  if (email && password) {
    const cookieStore = await cookies();
    cookieStore.set("session", "mock-session-token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });
    return true;
  }
  return false;
}

// Mock logout function
export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}
