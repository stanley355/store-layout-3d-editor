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
  "#A3D4D5": "showcase",
  "#307FE0": "detail",
  "#CAB882": "detail",
  "#BDA55E": "detail",
};

export const KIND_HEIGHT_MAP: Record<LayoutObjectKind, number> = {
  floor: 0.08,
  wall: 1.15,
  showcase: 0.55,
  chair: 0.28,
  table: 0.42,
  detail: 0.12,
};

export const KIND_ELEVATION_MAP: Record<LayoutObjectKind, number> = {
  floor: 0,
  wall: 0.08,
  showcase: 0.1,
  chair: 0.12,
  table: 0.12,
  detail: 0.14,
};

export const KIND_LABEL_MAP: Record<LayoutObjectKind, string> = {
  floor: "Floor plate",
  wall: "Wall or border",
  showcase: "Showcase",
  chair: "Chair",
  table: "Table",
  detail: "Detail",
};

export const FURNITURE_FILL_COLOR = "#CAB882";
export const FURNITURE_MIN_AREA = 0.5;
export const TABLE_ASPECT_RATIO = 1.35;

export const LEGEND_ENTRIES = [
  { kind: "showcase", label: "Showcase", color: "#A3D4D5" },
  { kind: "chair", label: "Chair", color: FURNITURE_FILL_COLOR },
  { kind: "table", label: "Table", color: FURNITURE_FILL_COLOR },
] as const;
