import { describe, expect, it } from "vitest";
import { DEFAULT_SVG_IMPORT_OPTIONS } from "@/lib/svg-import/config";
import { importSvgText } from "@/lib/svg-import/import-svg-text";

const sampleSvg = `
<svg width="120" height="100" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="80" height="50" fill="#B2A98D" />
  <rect x="10" y="10" width="80" height="8" fill="#754800" />
  <rect x="30" y="30" width="18" height="12" rx="3" fill="#A3D4D5" stroke="#307FE0" />
  <path d="M5 5h1v1h-1z" fill="#307FE0" />
</svg>`;

describe("importSvgText", () => {
  it("classifies store layout colors into floors, walls, fixtures, and filtered details", () => {
    const layout = importSvgText(sampleSvg, {
      ...DEFAULT_SVG_IMPORT_OPTIONS,
      minDetailArea: 5,
    });

    expect(layout.source.width).toBe(120);
    expect(layout.source.height).toBe(100);
    expect(layout.objects.some((object) => object.kind === "floor")).toBe(true);
    expect(layout.objects.some((object) => object.kind === "wall")).toBe(true);
    expect(layout.objects.some((object) => object.kind === "fixture")).toBe(true);
    expect(layout.objects.every((object) => object.bounds.width > 0)).toBe(true);
    expect(layout.objects.every((object) => object.bounds.depth > 0)).toBe(true);
    expect(layout.objects.find((object) => object.sourceColor === "#307FE0")).toBeUndefined();
  });

  it("normalizes SVG coordinates into a centered auto-fit scene", () => {
    const layout = importSvgText(sampleSvg, DEFAULT_SVG_IMPORT_OPTIONS);

    expect(layout.bounds.width).toBeCloseTo(DEFAULT_SVG_IMPORT_OPTIONS.targetSceneSize);
    expect(layout.bounds.center.x).toBeCloseTo(0);
    expect(layout.bounds.center.z).toBeCloseTo(0);
    expect(layout.objects[0].points[0].x).toBeLessThan(0);
    expect(layout.objects[0].points[0].z).toBeGreaterThan(0);
  });

  it("rejects malformed SVG text", () => {
    expect(() => importSvgText("<div>not svg</div>", DEFAULT_SVG_IMPORT_OPTIONS)).toThrow(
      "Upload a valid SVG file.",
    );
  });
});
