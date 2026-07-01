import { describe, expect, it } from "vitest";
import { getLayoutStats } from "@/lib/scene/layout-counts";
import type { LayoutObject, StoreLayout } from "@/types/store-layout";

function object(kind: LayoutObject["kind"], countable = true): LayoutObject {
  return {
    id: `${kind}-${countable}`,
    kind,
    sourceColor: "#000000",
    label: kind,
    points: [],
    bounds: {
      minX: 0,
      maxX: 1,
      minZ: 0,
      maxZ: 1,
      width: 1,
      depth: 1,
      center: { x: 0.5, z: 0.5 },
    },
    height: 1,
    elevation: 0,
    selectable: true,
    countable,
  };
}

describe("getLayoutStats", () => {
  it("counts only chairs, tables, and showcases as objects", () => {
    const layout: StoreLayout = {
      id: "stats",
      source: {
        fileName: "stats.svg",
        width: 100,
        height: 100,
        viewBox: [0, 0, 100, 100],
      },
      bounds: {
        minX: 0,
        maxX: 1,
        minZ: 0,
        maxZ: 1,
        width: 1,
        depth: 1,
        center: { x: 0.5, z: 0.5 },
      },
      objects: [
        object("floor", false),
        object("wall", false),
        object("detail", false),
        object("chair"),
        object("chair"),
        object("table"),
        object("showcase"),
      ],
    };

    expect(getLayoutStats(layout)).toEqual({
      objects: 4,
      chairs: 2,
      tables: 1,
      showcases: 1,
    });
  });
});
