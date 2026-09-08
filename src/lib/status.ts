import { BookingStatus } from "@prisma/client";

export const STATUS_LABEL: Record<BookingStatus, string> = {
  NEW: "Nowa",
  CONFIRMED: "Potwierdzona",
  DONE: "Zrobiona",
  CANCELLED: "Odwołana",
};

export const STATUS_CLASS: Record<BookingStatus, string> = {
  NEW: "bg-accent/15 text-accent-bright ring-accent/30",
  CONFIRMED: "bg-info/15 text-info ring-info/30",
  DONE: "bg-ok/15 text-ok ring-ok/30",
  CANCELLED: "bg-fg/5 text-fg-mute ring-fg/10",
};
