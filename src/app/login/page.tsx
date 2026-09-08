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
    <div className="shell flex flex-1 items-center py-40">
      <div className="grid w-full gap-16 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p className="font-mono text-xs tracking-[0.28em] text-fg-mute uppercase">Panel</p>
          <h1 className="mt-4 font-display text-[clamp(3rem,8vw,6rem)] leading-[0.9] font-semibold uppercase">
            Mechanik
          </h1>
          <p className="mt-6 max-w-sm text-fg-dim">
            Grafik dnia: potwierdź, oznacz jako zrobione albo odwołaj. Rezerwacje
            klientów pojawiają się tu od razu.
          </p>
          <p className="mt-8 inline-flex flex-col gap-1 rounded-2xl border border-line bg-surface px-5 py-4 font-mono text-xs text-fg-dim">
            <span className="text-fg-mute">Konto demo</span>
            <span className="text-fg">mechanik@slot.dev</span>
            <span className="text-fg">haslo123</span>
          </p>
        </div>

        <div className="rounded-[2rem] border border-line bg-surface p-8 sm:p-10">
          <LoginForm callbackUrl={safeCallbackUrl} />
        </div>
      </div>
    </div>
  );
}
