import { z } from "zod";

const PHONE_SHAPE = /^[+()\d\s-]+$/;

/** Count the actual digits, ignoring "+", spaces, dashes and parens. */
function digitCount(value: string): number {
  return value.replace(/\D/g, "").length;
}

const phoneField = z
  .string()
  .trim()
  .regex(PHONE_SHAPE, "Podaj numer telefonu (np. 500 123 456).")
  .refine((value) => {
    const digits = digitCount(value);
    return digits >= 9 && digits <= 15;
  }, "Podaj numer telefonu (np. 500 123 456).");

export const publicBookingSchema = z.object({
  serviceId: z.string().min(1, "Wybierz usługę."),
  dateKey: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Wybierz dzień."),
  startHour: z.coerce.number().int("Wybierz godzinę.").min(0).max(23),
  customerName: z
    .string()
    .trim()
    .min(2, "Podaj imię (min. 2 znaki).")
    .max(80, "Imię jest za długie."),
  customerPhone: phoneField,
  note: z
    .string()
    .trim()
    .max(1000, "Opis jest za długi (max 1000 znaków).")
    .optional()
    .transform((value) => (value ? value : undefined)),
});

export type PublicBookingInput = z.infer<typeof publicBookingSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Podaj poprawny email."),
  password: z.string().min(1, "Podaj hasło."),
});

/**
 * Best-effort E.164 for Polish numbers:
 *   "500 123 456"      -> "+48500123456"
 *   "+48 500 123 456"  -> "+48500123456"
 *   "0048500123456"    -> "+48500123456"
 * Anything else keeps its digits behind a leading "+".
 */
export function normalizePhone(raw: string): string {
  let digits = raw.replace(/\D/g, "");

  if (digits.startsWith("00")) {
    digits = digits.slice(2);
  }
  if (digits.length === 9) {
    return `+48${digits}`;
  }
  if (digits.startsWith("48") && digits.length === 11) {
    return `+${digits}`;
  }
  return `+${digits}`;
}
