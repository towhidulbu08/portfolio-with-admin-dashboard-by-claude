import { NextResponse } from "next/server";
import { getSessionFromCookies } from "./auth";

// Call at the top of any mutating API route. Returns a 401 response to
// return early with if there's no valid admin session, otherwise null.
export function requireAdmin() {
  const session = getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}
