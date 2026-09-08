import { BookingStatus } from "@prisma/client";

export const STATUS_LABEL: Record<BookingStatus, string> = {
  NEW: "Nowa",
  CONFIRMED: "Potwierdzona",
  DONE: "Zrobiona",
  CANCELLED: "Odwołana",
};

export const STATUS_CLASS: Record<BookingStatus, string> = {
  NEW: "bg-rust/15 text-rust ring-rust/30",
  CONFIRMED: "bg-sky-900/10 text-sky-900 ring-sky-900/20",
  DONE: "bg-emerald-800/10 text-emerald-800 ring-emerald-800/20",
  CANCELLED: "bg-stone-400/20 text-stone-500 ring-stone-400/30",
};
