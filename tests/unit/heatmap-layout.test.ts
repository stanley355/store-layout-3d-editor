import { describe, expect, it } from "vitest";
import { getHeatmapDiskGeometryArgs, getHeatmapRingPosition } from "@/lib/scene/heatmap-layout";
import type { LayoutObject } from "@/types/store-layout";

const object: LayoutObject = {
  id: "chair-1",
  kind: "chair",
  sourceColor: "#CAB882",
  displayColor: "#d2bd78",
  label: "Chair",
  zoneLabel: "Chair",
  metrics: [],
  points: [],
  bounds: {
    minX: 2,
    maxX: 4,
    minZ: 5,
    maxZ: 7,
    width: 2,
    depth: 2,
    center: { x: 3, z: 6 },
  },
  height: 0.42,
  elevation: 0.12,
  selectable: true,
  countable: true,
  showFloatingCard: false,
  heatmapEnabled: true,
  heatmapIntensity: 0.5,
};

describe("getHeatmapRingPosition", () => {
  it("places the ring on top of the object instead of near the map floor", () => {
    expect(getHeatmapRingPosition(object)).toEqual([3, 0.55, 6]);
  });
});

describe("getHeatmapDiskGeometryArgs", () => {
  it("uses a filled disk radius that covers the object footprint", () => {
    const [radius, segments] = getHeatmapDiskGeometryArgs(object);

    expect(radius).toBeCloseTo(2.05);
    expect(segments).toBe(64);
  });
});
