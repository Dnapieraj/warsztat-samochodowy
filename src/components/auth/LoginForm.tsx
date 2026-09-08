"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";

export function LoginForm({ callbackUrl }: { callbackUrl?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, undefined);

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="callbackUrl" value={callbackUrl ?? "/panel"} />

      <label className="block">
        <span className="font-mono text-[0.65rem] tracking-[0.2em] text-fg-mute uppercase">Email</span>
        <input
          required
          type="email"
          name="email"
          autoComplete="username"
          defaultValue="mechanik@slot.dev"
          className="mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none transition-colors focus:border-accent"
        />
      </label>

      <label className="block">
        <span className="font-mono text-[0.65rem] tracking-[0.2em] text-fg-mute uppercase">Hasło</span>
        <input
          required
          type="password"
          name="password"
          autoComplete="current-password"
          className="mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none transition-colors focus:border-accent"
        />
      </label>

      {state?.error && (
        <p className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-accent-bright" role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        data-cursor="hot"
        className="w-full rounded-full bg-accent px-6 py-3.5 font-display text-base font-semibold tracking-[0.16em] text-bg uppercase transition-colors hover:bg-accent-bright disabled:opacity-60"
      >
        {pending ? "Loguję…" : "Wejdź do panelu"}
      </button>
    </form>
  );
}
