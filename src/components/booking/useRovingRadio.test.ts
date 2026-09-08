import { describe, expect, it } from "vitest";
import { nextRadioValue } from "@/components/booking/useRovingRadio";

describe("nextRadioValue", () => {
  const days = ["mon", "tue", "wed", "thu"];

  it("moves forward and wraps around", () => {
    expect(nextRadioValue(days, "mon", "ArrowRight")).toBe("tue");
    expect(nextRadioValue(days, "thu", "ArrowRight")).toBe("mon");
    expect(nextRadioValue(days, "wed", "ArrowDown")).toBe("thu");
  });

  it("moves backward and wraps around", () => {
    expect(nextRadioValue(days, "tue", "ArrowLeft")).toBe("mon");
    expect(nextRadioValue(days, "mon", "ArrowLeft")).toBe("thu");
    expect(nextRadioValue(days, "wed", "ArrowUp")).toBe("tue");
  });

  it("jumps to the ends with Home / End", () => {
    expect(nextRadioValue(days, "wed", "Home")).toBe("mon");
    expect(nextRadioValue(days, "tue", "End")).toBe("thu");
  });

  it("with nothing selected, forward picks the first and backward the last", () => {
    expect(nextRadioValue(days, null, "ArrowRight")).toBe("mon");
    expect(nextRadioValue(days, null, "ArrowLeft")).toBe("thu");
  });

  it("only ever lands on an enabled option (disabled ones are pre-filtered out)", () => {
    const enabled = [8, 11, 15]; // 9, 10, 12, 13, 14 are taken/past
    expect(nextRadioValue(enabled, 8, "ArrowRight")).toBe(11);
    expect(nextRadioValue(enabled, 15, "ArrowRight")).toBe(8);
  });

  it("returns null for an empty group", () => {
    expect(nextRadioValue([], null, "ArrowRight")).toBeNull();
  });
});
