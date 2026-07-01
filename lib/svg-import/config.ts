import type { LayoutObjectKind, SvgImportOptions } from "@/types/store-layout";

export const DEFAULT_SVG_IMPORT_OPTIONS: SvgImportOptions = {
  maxFileSizeBytes: 5 * 1024 * 1024,
  targetSceneSize: 28,
  minDetailArea: 0.018,
};

export const COLOR_KIND_MAP: Record<string, LayoutObjectKind> = {
  "#B2A98D": "floor",
  "#C4BA9B": "floor",
  "#754800": "wall",
  "#A3D4D5": "fixture",
  "#307FE0": "detail",
  "#CAB882": "marker",
  "#BDA55E": "marker",
};

export const KIND_HEIGHT_MAP: Record<LayoutObjectKind, number> = {
  floor: 0.08,
  wall: 1.15,
  fixture: 0.55,
  marker: 0.2,
  detail: 0.12,
};

export const KIND_ELEVATION_MAP: Record<LayoutObjectKind, number> = {
  floor: 0,
  wall: 0.08,
  fixture: 0.1,
  marker: 0.12,
  detail: 0.14,
};

export const KIND_LABEL_MAP: Record<LayoutObjectKind, string> = {
  floor: "Floor plate",
  wall: "Wall or border",
  fixture: "Fixture",
  marker: "Marker",
  detail: "Detail",
};
