import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

// Uses the edge-safe config so the database client stays out of the
// middleware bundle.
export default NextAuth(authConfig).auth;

export const config = {
  matcher: ["/dashboard/:path*"],
};
