import {
  Battery,
  Cog,
  Disc3,
  Droplet,
  Fan,
  Lightbulb,
  Move3d,
  ScanSearch,
  Search,
  ShieldCheck,
  Snowflake,
  Thermometer,
  Waves,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * Services come from the DB by name, so we match on keywords instead of an id —
 * the seed stays free to rename things without breaking the UI.
 */
const RULES: Array<[RegExp, LucideIcon]> = [
  [/olej|filtr/, Droplet],
  [/opon|koł|kol|wyważ/, Disc3],
  [/przegląd|kontrola stanu/, ShieldCheck],
  [/tarcz|klock|hamulc/, Disc3],
  [/płyn hamulc/, Droplet],
  [/diagnostyk|błęd|komputer/, ScanSearch],
  [/klimatyz/, Snowflake],
  [/rozrząd|pasek|łańcuch/, Cog],
  [/amortyzat|zawiesz/, Waves],
  [/geometri|zbieżnoś/, Move3d],
  [/akumulator|alternator/, Battery],
  [/świec|zapłon/, Zap],
  [/sprzęgł/, Cog],
  [/wydech|tłumik/, Fan],
  [/chłodnicz|termostat/, Thermometer],
  [/żarów|oświetl|reflektor|światł/, Lightbulb],
  [/zakup|używan|ocena/, Search],
];

export function iconForService(serviceName: string): LucideIcon {
  const name = serviceName.toLowerCase();
  for (const [pattern, icon] of RULES) {
    if (pattern.test(name)) return icon;
  }
  return Wrench;
}
