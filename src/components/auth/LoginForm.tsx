"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";

export function LoginForm({ callbackUrl }: { callbackUrl?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="callbackUrl" value={callbackUrl ?? "/panel"} />
      <label className="block">
        <span className="text-sm font-medium">Email</span>
        <input
          required
          type="email"
          name="email"
          autoComplete="username"
          defaultValue="mechanik@slot.dev"
          className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3 outline-none ring-rust/30 focus:ring-2"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Hasło</span>
        <input
          required
          type="password"
          name="password"
          autoComplete="current-password"
          className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3 outline-none ring-rust/30 focus:ring-2"
        />
      </label>
      {state?.error && (
        <p className="rounded-xl bg-rust/10 px-3 py-2 text-sm text-rust-dark">{state.error}</p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-steel px-6 py-3 font-display text-lg font-semibold tracking-[0.14em] text-paper uppercase hover:bg-ink disabled:opacity-60"
      >
        {pending ? "Loguję…" : "Wejdź do panelu"}
      </button>
    </form>
  );
}
