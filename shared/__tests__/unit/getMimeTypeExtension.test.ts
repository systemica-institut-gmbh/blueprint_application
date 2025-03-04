import { describe, it, expect } from "vitest";
import { getMimeTypeFromExtension } from "@blueprint/shared/utils/getMimeTypeExtension";

describe("getMimeTypeFromExtension", () => {
  it("should return correct MIME type for known extensions", () => {
    expect(getMimeTypeFromExtension("image.jpg")).toBe("image/jpeg");
    expect(getMimeTypeFromExtension("image.jpeg")).toBe("image/jpeg");
    expect(getMimeTypeFromExtension("image.png")).toBe("image/png");
    expect(getMimeTypeFromExtension("image.gif")).toBe("image/gif");
    expect(getMimeTypeFromExtension("image.webp")).toBe("image/webp");
  });

  it("should return default MIME type for unknown extensions", () => {
    expect(getMimeTypeFromExtension("image.txt")).toBe("image/jpeg");
    expect(getMimeTypeFromExtension("image.unknown")).toBe("image/jpeg");
  });

  it("should return default MIME type for strings without extensions", () => {
    expect(getMimeTypeFromExtension("image")).toBe("image/jpeg");
    expect(getMimeTypeFromExtension("")).toBe("image/jpeg");
  });

  it("should handle URLs with uppercase extensions correctly", () => {
    expect(getMimeTypeFromExtension("image.JPG")).toBe("image/jpeg");
    expect(getMimeTypeFromExtension("image.JPEG")).toBe("image/jpeg");
    expect(getMimeTypeFromExtension("image.PNG")).toBe("image/png");
    expect(getMimeTypeFromExtension("image.GIF")).toBe("image/gif");
    expect(getMimeTypeFromExtension("image.WEBP")).toBe("image/webp");
  });
});
