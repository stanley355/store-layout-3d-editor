import type { LayoutBounds, StoreLayout, Vec2, ZoneMetric } from "@/types/store-layout";

export type ExportedLayoutObject = {
  id: string;
  kind: StoreLayout["objects"][number]["kind"];
  points: Vec2[];
  bounds: LayoutBounds;
  height: number;
  elevation: number;
  sourceColor: string;
  displayColor: string;
  zoneLabel: string;
  metrics: ZoneMetric[];
  showFloatingCard: boolean;
  heatmapEnabled: boolean;
  heatmapIntensity: number;
};

export type ExportedStoreLayout = {
  schemaVersion: 1;
  source: StoreLayout["source"];
  bounds: LayoutBounds;
  objects: ExportedLayoutObject[];
};

export function serializeLayoutForExport(layout: StoreLayout): ExportedStoreLayout {
  return {
    schemaVersion: 1,
    source: layout.source,
    bounds: layout.bounds,
    objects: layout.objects.map((object) => ({
      id: object.id,
      kind: object.kind,
      points: object.points,
      bounds: object.bounds,
      height: object.height,
      elevation: object.elevation,
      sourceColor: object.sourceColor,
      displayColor: object.displayColor,
      zoneLabel: object.zoneLabel,
      metrics: object.metrics,
      showFloatingCard: object.showFloatingCard,
      heatmapEnabled: object.heatmapEnabled,
      heatmapIntensity: object.heatmapIntensity,
    })),
  };
}

export function getLayoutExportFileName(sourceFileName: string) {
  return `${sourceFileName.replace(/\.svg$/i, "")}-layout.json`;
}
