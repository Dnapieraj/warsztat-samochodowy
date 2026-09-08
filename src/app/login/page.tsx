import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Logowanie mechanika",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const session = await auth();
  if (session?.user) {
    redirect("/panel");
  }

  const { callbackUrl } = await searchParams;
  const safeCallbackUrl =
    callbackUrl && callbackUrl.startsWith("/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/panel";

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16">
      <p className="text-sm font-medium tracking-[0.2em] text-rust uppercase">Panel</p>
      <h1 className="mt-2 font-display text-5xl font-semibold tracking-wide uppercase">
        Mechanik
      </h1>
      <p className="mt-3 mb-8 text-ink/70">
        Konto demo: <span className="font-medium text-ink">mechanik@slot.dev</span> / haslo123
      </p>
      <LoginForm callbackUrl={safeCallbackUrl} />
    </div>
  );
}
