import { z } from "zod";

const phoneDigits = /^\+?[0-9\s-]{8,16}$/;

export const publicBookingSchema = z.object({
  serviceId: z.string().min(1, "Wybierz usługę."),
  dateKey: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Wybierz dzień."),
  startHour: z.coerce
    .number()
    .int("Wybierz godzinę.")
    .min(0)
    .max(23),
  customerName: z
    .string()
    .trim()
    .min(2, "Podaj imię (min. 2 znaki).")
    .max(80, "Imię jest za długie."),
  customerPhone: z
    .string()
    .trim()
    .regex(phoneDigits, "Podaj numer telefonu (np. 500 123 456)."),
});

export type PublicBookingInput = z.infer<typeof publicBookingSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Podaj poprawny email."),
  password: z.string().min(1, "Podaj hasło."),
});

export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("48") && digits.length === 11) {
    return `+${digits}`;
  }
  if (digits.length === 9) {
    return `+48${digits}`;
  }
  return `+${digits}`;
}
