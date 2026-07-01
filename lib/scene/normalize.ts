import type { Vec2 } from "@/types/store-layout";

export function normalizeSvgPoint(
  x: number,
  y: number,
  viewBox: [number, number, number, number],
  targetSceneSize: number,
): Vec2 {
  const [viewMinX, viewMinY, viewWidth, viewHeight] = viewBox;
  const scale = targetSceneSize / Math.max(viewWidth, viewHeight);
  const centerX = viewMinX + viewWidth / 2;
  const centerY = viewMinY + viewHeight / 2;

  return {
    x: -(x - centerX) * scale,
    z: -(y - centerY) * scale,
  };
}
