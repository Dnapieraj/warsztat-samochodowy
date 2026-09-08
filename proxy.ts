import { NextResponse } from "next/server";
import NextAuth from "next-auth";
import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";

const authConfig = {
  trustHost: true,
  pages: { signIn: "/login" },
  providers: [Credentials({ credentials: { email: {}, password: {} } })],
} satisfies NextAuthConfig;

const { auth } = NextAuth(authConfig);

const handler = auth((request) => {
  if (!request.auth && request.nextUrl.pathname.startsWith("/panel")) {
    const login = new URL("/login", request.nextUrl.origin);
    login.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(login);
  }
  return NextResponse.next();
});

export default handler;
export { handler as proxy };

export const config = {
  matcher: ["/panel/:path*"],
};
