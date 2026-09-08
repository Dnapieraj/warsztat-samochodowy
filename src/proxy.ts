import { NextResponse } from "next/server";
import NextAuth from "next-auth";
import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";

/**
 * Edge proxy (Next.js 16 renamed `middleware` → `proxy`).
 * Must live next to the `app` directory — i.e. `src/proxy.ts`, not the repo root.
 *
 * A trimmed NextAuth instance: no DB, no bcrypt (those cannot run on the edge),
 * just enough to read the JWT and tell whether the visitor is signed in.
 */
const authConfig = {
  trustHost: true,
  pages: { signIn: "/login" },
  providers: [Credentials({ credentials: { email: {}, password: {} } })],
} satisfies NextAuthConfig;

const { auth } = NextAuth(authConfig);

const handler = auth((request) => {
  const isPanel = request.nextUrl.pathname.startsWith("/panel");

  if (isPanel && !request.auth) {
    const login = new URL("/login", request.nextUrl.origin);
    login.searchParams.set("callbackUrl", request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
});

export default handler;
export { handler as proxy };

export const config = {
  matcher: ["/panel", "/panel/:path*"],
};
