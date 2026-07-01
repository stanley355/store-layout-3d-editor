import { ExtrudeGeometry, Shape, Vector2 } from "three";
import type { LayoutObject } from "@/types/store-layout";

export function createExtrudedLayoutGeometry(object: LayoutObject) {
  const shape = new Shape(
    object.points.map((point) => new Vector2(point.x, -point.z)),
  );

  const geometry = new ExtrudeGeometry(shape, {
    depth: object.height,
    bevelEnabled: false,
  });

  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, object.elevation, 0);
  geometry.computeVertexNormals();

  return geometry;
}
