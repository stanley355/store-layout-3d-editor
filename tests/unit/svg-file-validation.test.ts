import { describe, expect, it } from "vitest";
import { DEFAULT_SVG_IMPORT_OPTIONS } from "@/lib/svg-import/config";
import { validateSvgFile } from "@/lib/svg-import/validate-svg-file";

describe("validateSvgFile", () => {
  it("accepts SVG files within the configured size limit", () => {
    const file = new File(["<svg />"], "layout.svg", { type: "image/svg+xml" });

    expect(validateSvgFile(file, DEFAULT_SVG_IMPORT_OPTIONS)).toBeNull();
  });

  it("rejects non-SVG files", () => {
    const file = new File(["hello"], "layout.png", { type: "image/png" });

    expect(validateSvgFile(file, DEFAULT_SVG_IMPORT_OPTIONS)).toBe("Upload an .svg file.");
  });

  it("rejects files larger than the configured limit", () => {
    const file = new File(["x".repeat(20)], "layout.svg", { type: "image/svg+xml" });

    expect(
      validateSvgFile(file, {
        ...DEFAULT_SVG_IMPORT_OPTIONS,
        maxFileSizeBytes: 10,
      }),
    ).toBe("SVG file is larger than 10 B.");
  });
});
