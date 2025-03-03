import { describe, it, expect } from "vitest";
import { msToHours, convertToMilliseconds } from "@blueprint/shared/utils/timeConversion";

describe("Describing msToHours utils function", () => {
  it("should correctly convert milliseconds to HH:mm format", () => {
    expect(msToHours(0)).toBe("00:00"); // Edge case: 0 ms
    expect(msToHours(3600000)).toBe("01:00"); // 1 hour
    expect(msToHours(3660000)).toBe("01:01"); // 1 hour and 1 minute
    expect(msToHours(86399000)).toBe("23:59"); // 23 hours and 59 minutes
  });

  it("should handle single-digit hours and minutes", () => {
    expect(msToHours(60000)).toBe("00:01"); // 1 minute
    expect(msToHours(36000000)).toBe("10:00"); // 10 hours
  });

  it("should handle large values correctly", () => {
    expect(msToHours(172800000)).toBe("48:00"); // 48 hours problematic
  });
});

describe("Describing convertToMilliseconds utils function", () => {
  it("should correctly convert HH:mm format to milliseconds", () => {
    expect(convertToMilliseconds("00:00")).toBe(0); // Edge case: 0 ms
    expect(convertToMilliseconds("01:00")).toBe(3600000); // 1 hour
    expect(convertToMilliseconds("01:01")).toBe(3660000); // 1 hour and 1 minute
    expect(convertToMilliseconds("23:59")).toBe(86340000); // 23 hours and 59 minutes
  });

  it("should handle single-digit hours and minutes", () => {
    expect(convertToMilliseconds("0:01")).toBe(60000); // 1 minute
    expect(convertToMilliseconds("10:00")).toBe(36000000); // 10 hours
  });

  it("should return 0 for invalid time strings", () => {
    expect(convertToMilliseconds("invalid")).toBe(0);
    expect(convertToMilliseconds("")).toBe(0);
    expect(convertToMilliseconds("25:61")).toBe(0); // Invalid hours and minutes
    expect(convertToMilliseconds("123")).toBe(0); // Non-HH:mm format
  });
});
