import { describe, expect, it } from "vitest";
import { loginSchema, normalizePhone, publicBookingSchema } from "@/lib/validations";

describe("normalizePhone", () => {
  it("prefixes a bare 9-digit Polish number with +48", () => {
    expect(normalizePhone("500123456")).toBe("+48500123456");
    expect(normalizePhone("500 123 456")).toBe("+48500123456");
    expect(normalizePhone("500-123-456")).toBe("+48500123456");
  });

  it("keeps an already-prefixed +48 number", () => {
    expect(normalizePhone("+48 500 123 456")).toBe("+48500123456");
  });

  it("converts the 00 international prefix", () => {
    expect(normalizePhone("0048500123456")).toBe("+48500123456");
  });

  it("falls back to a plain + for other shapes", () => {
    expect(normalizePhone("+49 170 1234567")).toBe("+491701234567");
  });
});

describe("publicBookingSchema", () => {
  const valid = {
    serviceId: "svc_1",
    dateKey: "2026-06-15",
    startHour: 10,
    customerName: "Jan Kowalski",
    customerPhone: "500 123 456",
  };

  it("accepts a well-formed booking", () => {
    const parsed = publicBookingSchema.safeParse(valid);
    expect(parsed.success).toBe(true);
  });

  it("coerces a numeric string startHour", () => {
    const parsed = publicBookingSchema.safeParse({ ...valid, startHour: "10" });
    expect(parsed.success).toBe(true);
    if (parsed.success) expect(parsed.data.startHour).toBe(10);
  });

  it("trims the name and rejects one that is too short", () => {
    expect(publicBookingSchema.safeParse({ ...valid, customerName: " A " }).success).toBe(false);
    const ok = publicBookingSchema.safeParse({ ...valid, customerName: "  Ala  " });
    expect(ok.success && ok.data.customerName).toBe("Ala");
  });

  it("rejects a bad date format", () => {
    expect(publicBookingSchema.safeParse({ ...valid, dateKey: "15/06/2026" }).success).toBe(false);
  });

  it("rejects a phone with too few real digits", () => {
    expect(publicBookingSchema.safeParse({ ...valid, customerPhone: "12345" }).success).toBe(false);
  });

  it("treats an empty note as undefined and caps the length", () => {
    const empty = publicBookingSchema.safeParse({ ...valid, note: "   " });
    expect(empty.success && empty.data.note).toBeUndefined();

    const kept = publicBookingSchema.safeParse({ ...valid, note: "stuka z przodu" });
    expect(kept.success && kept.data.note).toBe("stuka z przodu");

    const tooLong = publicBookingSchema.safeParse({ ...valid, note: "x".repeat(1001) });
    expect(tooLong.success).toBe(false);
  });
});

describe("loginSchema", () => {
  it("accepts an email + password", () => {
    expect(loginSchema.safeParse({ email: "a@b.pl", password: "x" }).success).toBe(true);
  });

  it("rejects an invalid email or empty password", () => {
    expect(loginSchema.safeParse({ email: "not-an-email", password: "x" }).success).toBe(false);
    expect(loginSchema.safeParse({ email: "a@b.pl", password: "" }).success).toBe(false);
  });
});
