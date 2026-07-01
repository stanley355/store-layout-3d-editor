import type { LayoutBounds, Vec2 } from "@/types/store-layout";

export function getBounds(points: Vec2[]): LayoutBounds {
  const minX = Math.min(...points.map((point) => point.x));
  const maxX = Math.max(...points.map((point) => point.x));
  const minZ = Math.min(...points.map((point) => point.z));
  const maxZ = Math.max(...points.map((point) => point.z));
  const width = maxX - minX;
  const depth = maxZ - minZ;

  return {
    minX,
    maxX,
    minZ,
    maxZ,
    width,
    depth,
    center: {
      x: minX + width / 2,
      z: minZ + depth / 2,
    },
  };
}

export function getSceneBounds(bounds: LayoutBounds[]): LayoutBounds {
  return getBounds(
    bounds.flatMap((bound) => [
      { x: bound.minX, z: bound.minZ },
      { x: bound.maxX, z: bound.maxZ },
    ]),
  );
}

export function getPolygonArea(points: Vec2[]) {
  if (points.length < 3) {
    return 0;
  }

  const total = points.reduce((sum, point, index) => {
    const next = points[(index + 1) % points.length];
    return sum + point.x * next.z - next.x * point.z;
  }, 0);

  return Math.abs(total / 2);
}
