import { describe, expect, it } from "vitest";
import { DEFAULT_SVG_IMPORT_OPTIONS } from "@/lib/svg-import/config";
import { importSvgText } from "@/lib/svg-import/import-svg-text";

const sampleSvg = `
<svg width="120" height="100" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="80" height="50" fill="#B2A98D" />
  <rect x="10" y="10" width="80" height="8" fill="#754800" />
  <rect x="30" y="30" width="18" height="12" rx="3" fill="#A3D4D5" stroke="#307FE0" />
  <circle cx="84" cy="74" r="4" fill="#CAB882" />
  <rect x="92" y="70" width="8" height="8" fill="#CAB882" />
  <rect x="20" y="70" width="22" height="6" fill="#CAB882" />
  <rect x="50" y="70" width="2" height="2" fill="#CAB882" />
  <rect x="70" y="70" width="8" height="8" fill="#BDA55E" />
  <path d="M5 5h1v1h-1z" fill="#307FE0" />
</svg>`;

describe("importSvgText", () => {
  it("classifies store layout colors into walls, showcases, chairs, tables, and filtered details", () => {
    const layout = importSvgText(sampleSvg, {
      ...DEFAULT_SVG_IMPORT_OPTIONS,
      minDetailArea: 5,
    });

    expect(layout.source.width).toBe(120);
    expect(layout.source.height).toBe(100);
    expect(layout.objects.some((object) => object.kind === "floor")).toBe(true);
    expect(layout.objects.some((object) => object.kind === "wall")).toBe(true);
    expect(layout.objects.some((object) => object.kind === "showcase")).toBe(true);
    expect(layout.objects.some((object) => object.kind === "chair" && object.countable)).toBe(true);
    expect(
      layout.objects.some(
        (object) =>
          object.kind === "table" &&
          object.countable &&
          Math.abs(object.bounds.width - object.bounds.depth) < 0.001,
      ),
    ).toBe(true);
    expect(
      layout.objects.some(
        (object) =>
          object.kind === "table" &&
          object.countable &&
          Math.abs(object.bounds.width - object.bounds.depth) >= 0.001,
      ),
    ).toBe(true);
    expect(layout.objects.some((object) => object.sourceColor === "#BDA55E" && object.countable)).toBe(false);
    expect(layout.objects.every((object) => object.bounds.width > 0)).toBe(true);
    expect(layout.objects.every((object) => object.bounds.depth > 0)).toBe(true);
    expect(layout.objects.find((object) => object.sourceColor === "#307FE0")).toBeUndefined();
  });

  it("initializes editable zone metadata for imported countable objects", () => {
    const layout = importSvgText(sampleSvg, DEFAULT_SVG_IMPORT_OPTIONS);
    const table = layout.objects.find((object) => object.kind === "table" && object.countable);
    const floor = layout.objects.find((object) => object.kind === "floor");

    expect(table).toMatchObject({
      displayColor: "#bca15f",
      zoneLabel: "Table",
      metrics: [],
      showFloatingCard: false,
      heatmapEnabled: false,
      heatmapIntensity: 0.5,
    });
    expect(floor).toMatchObject({
      displayColor: "#b7ad91",
      zoneLabel: "Floor plate",
      metrics: [],
      showFloatingCard: false,
      heatmapEnabled: false,
      heatmapIntensity: 0.5,
    });
  });

  it("normalizes SVG coordinates into a centered auto-fit scene", () => {
    const layout = importSvgText(sampleSvg, DEFAULT_SVG_IMPORT_OPTIONS);

    expect(layout.bounds.width).toBeCloseTo(DEFAULT_SVG_IMPORT_OPTIONS.targetSceneSize);
    expect(layout.bounds.center.x).toBeCloseTo(0);
    expect(layout.bounds.center.z).toBeCloseTo(0);
    expect(layout.objects[0].points[0].x).toBeGreaterThan(0);
    expect(layout.objects[0].points[0].z).toBeGreaterThan(0);
  });

  it("rejects malformed SVG text", () => {
    expect(() => importSvgText("<div>not svg</div>", DEFAULT_SVG_IMPORT_OPTIONS)).toThrow(
      "Upload a valid SVG file.",
    );
  });
});
