import type { LayoutObject } from "@/types/store-layout";

export function getHeatmapRingPosition(object: LayoutObject): [number, number, number] {
  return [
    object.bounds.center.x,
    object.elevation + object.height + 0.01,
    object.bounds.center.z,
  ];
}

export function getHeatmapDiskGeometryArgs(object: LayoutObject): [number, number] {
  const intensity = Math.max(0, Math.min(1, object.heatmapIntensity));
  const radius = Math.max(object.bounds.width, object.bounds.depth) * (0.8 + intensity * 0.45);

  return [radius, 64];
}
