import { describe, expect, it } from "vitest";
import { serializeLayoutForExport } from "@/lib/layout-export/serialize-layout";
import type { StoreLayout } from "@/types/store-layout";

const layout: StoreLayout = {
  id: "export-layout",
  source: {
    fileName: "demo.svg",
    width: 100,
    height: 80,
    viewBox: [0, 0, 100, 80],
  },
  bounds: {
    minX: -5,
    maxX: 5,
    minZ: -4,
    maxZ: 4,
    width: 10,
    depth: 8,
    center: { x: 0, z: 0 },
  },
  objects: [
    {
      id: "table-1",
      kind: "table",
      sourceColor: "#CAB882",
      displayColor: "#ff5500",
      label: "Table",
      zoneLabel: "Checkout table",
      metrics: [
        { id: "metric-1", label: "People count", value: "24" },
        { id: "metric-2", label: "Dwelling time", value: "6m" },
      ],
      points: [
        { x: 0, z: 0 },
        { x: 2, z: 0 },
        { x: 2, z: 1 },
      ],
      bounds: {
        minX: 0,
        maxX: 2,
        minZ: 0,
        maxZ: 1,
        width: 2,
        depth: 1,
        center: { x: 1, z: 0.5 },
      },
      height: 0.7,
      elevation: 0,
      selectable: true,
      countable: true,
      showFloatingCard: false,
      heatmapEnabled: true,
      heatmapIntensity: 0.8,
    },
  ],
};

describe("serializeLayoutForExport", () => {
  it("preserves geometry and editable zone metadata", () => {
    expect(serializeLayoutForExport(layout)).toEqual({
      schemaVersion: 1,
      source: layout.source,
      bounds: layout.bounds,
      objects: [
        {
          id: "table-1",
          kind: "table",
          points: layout.objects[0].points,
          bounds: layout.objects[0].bounds,
          height: 0.7,
          elevation: 0,
          sourceColor: "#CAB882",
          displayColor: "#ff5500",
          zoneLabel: "Checkout table",
          metrics: [
            { id: "metric-1", label: "People count", value: "24" },
            { id: "metric-2", label: "Dwelling time", value: "6m" },
          ],
          showFloatingCard: false,
          heatmapEnabled: true,
          heatmapIntensity: 0.8,
        },
      ],
    });
  });
});
