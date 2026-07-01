export type LayoutObjectKind = "floor" | "wall" | "showcase" | "chair" | "table" | "detail";

export type Vec2 = {
  x: number;
  z: number;
};

export type LayoutBounds = {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  width: number;
  depth: number;
  center: Vec2;
};

export type ZoneMetric = {
  id: string;
  label: string;
  value: string;
};

export type LayoutObject = {
  id: string;
  kind: LayoutObjectKind;
  sourceColor: string;
  displayColor: string;
  label: string;
  zoneLabel: string;
  metrics: ZoneMetric[];
  points: Vec2[];
  bounds: LayoutBounds;
  height: number;
  elevation: number;
  selectable: boolean;
  countable: boolean;
  showFloatingCard: boolean;
  heatmapEnabled: boolean;
  heatmapIntensity: number;
};

export type StoreLayout = {
  id: string;
  source: {
    fileName: string;
    width: number;
    height: number;
    viewBox: [number, number, number, number];
  };
  bounds: LayoutBounds;
  objects: LayoutObject[];
};

export type SvgImportOptions = {
  maxFileSizeBytes: number;
  targetSceneSize: number;
  minDetailArea: number;
};
