import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    workshopId: string;
    role: "MECHANIC";
  }

  interface Session {
    user: {
      id: string;
      workshopId: string;
      role: "MECHANIC";
    } & DefaultSession["user"];
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    workshopId: string;
    role: "MECHANIC";
  }
}
