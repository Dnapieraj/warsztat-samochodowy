import { ClipboardCheck, Disc3, Droplet, Wrench, type LucideIcon } from "lucide-react";

/**
 * Services come from the DB by name, so we match on keywords instead of an id
 * to keep the seed free to rename things without breaking the UI.
 */
export function iconForService(serviceName: string): LucideIcon {
  const name = serviceName.toLowerCase();

  if (name.includes("olej")) return Droplet;
  if (name.includes("opon") || name.includes("kół") || name.includes("kol")) return Disc3;
  if (name.includes("przegl")) return ClipboardCheck;

  return Wrench;
}
