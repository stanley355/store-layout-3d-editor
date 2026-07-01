import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import type { Shape, ShapePath } from "three";
import type { LayoutObject, StoreLayout, SvgImportOptions, Vec2 } from "@/types/store-layout";
import { getBounds, getPolygonArea } from "@/lib/scene/bounds";
import { LAYOUT_MATERIAL_COLORS } from "@/lib/scene/layout-colors";
import { normalizeSvgPoint } from "@/lib/scene/normalize";
import {
  FURNITURE_FILL_COLOR,
  FURNITURE_MIN_AREA,
  KIND_ELEVATION_MAP,
  KIND_HEIGHT_MAP,
  KIND_LABEL_MAP,
  TABLE_ASPECT_RATIO,
} from "./config";
import { classifySvgStyle } from "./classify-shape";
import { readSvgSource } from "./read-svg-source";

type SvgPathWithStyle = ShapePath & {
  userData?: {
    style?: {
      fill?: string;
      stroke?: string;
    };
  };
};

export function importSvgText(
  svgText: string,
  options: SvgImportOptions,
  fileName = "Uploaded SVG",
): StoreLayout {
  const source = readSvgSource(svgText);
  const loader = new SVGLoader();
  const svgData = loader.parse(svgText);
  const objects = svgData.paths.flatMap((path, pathIndex) =>
    convertPath(path as SvgPathWithStyle, pathIndex, source.viewBox, options),
  );

  if (objects.length === 0) {
    throw new Error("No supported store layout shapes were found in this SVG.");
  }

  return {
    id: `${fileName}-${Date.now()}`,
    source: {
      fileName,
      width: source.width,
      height: source.height,
      viewBox: source.viewBox,
    },
    bounds: getViewBoxBounds(source.viewBox, options),
    objects,
  };
}

function convertPath(
  path: SvgPathWithStyle,
  pathIndex: number,
  viewBox: [number, number, number, number],
  options: SvgImportOptions,
) {
  const classification = classifySvgStyle(path.userData?.style ?? {});

  if (!classification) {
    return [];
  }

  const shapes = path.toShapes();

  return shapes
    .map((shape, shapeIndex) =>
      convertShape(shape, pathIndex, shapeIndex, classification, viewBox, options),
    )
    .filter((object): object is LayoutObject => object !== null);
}

function convertShape(
  shape: Shape,
  pathIndex: number,
  shapeIndex: number,
  classification: NonNullable<ReturnType<typeof classifySvgStyle>>,
  viewBox: [number, number, number, number],
  options: SvgImportOptions,
): LayoutObject | null {
  const rawPoints = shape.extractPoints(8).shape;
  const points = rawPoints.map((point) =>
    normalizeSvgPoint(point.x, point.y, viewBox, options.targetSceneSize),
  );
  const dedupedPoints = removeDuplicateClosingPoint(points);
  const area = getPolygonArea(dedupedPoints);

  if (dedupedPoints.length < 3 || area === 0) {
    return null;
  }

  const kind = getSemanticKind(classification.kind, classification.sourceColor, dedupedPoints);

  if (kind === "detail" && area < options.minDetailArea) {
    return null;
  }

  const countable = kind === "chair" || kind === "table" || kind === "showcase";
  const label = KIND_LABEL_MAP[kind];

  return {
    id: `svg-${pathIndex}-${shapeIndex}`,
    kind,
    sourceColor: classification.sourceColor,
    displayColor: LAYOUT_MATERIAL_COLORS[kind],
    label,
    zoneLabel: label,
    metrics: [],
    points: dedupedPoints,
    bounds: getBounds(dedupedPoints),
    height: KIND_HEIGHT_MAP[kind],
    elevation: KIND_ELEVATION_MAP[kind],
    selectable: kind !== "detail",
    countable,
    showFloatingCard: false,
    heatmapEnabled: false,
    heatmapIntensity: 0.5,
  };
}

function getSemanticKind(
  baseKind: NonNullable<ReturnType<typeof classifySvgStyle>>["kind"],
  sourceColor: string,
  points: Vec2[],
) {
  if (sourceColor !== FURNITURE_FILL_COLOR) {
    return baseKind;
  }

  const bounds = getBounds(points);
  const area = bounds.width * bounds.depth;

  if (area < FURNITURE_MIN_AREA) {
    return "detail";
  }

  const aspectRatio = Math.max(bounds.width, bounds.depth) / Math.max(0.0001, Math.min(bounds.width, bounds.depth));

  if (aspectRatio >= TABLE_ASPECT_RATIO || isSharpRectangle(points)) {
    return "table";
  }

  return "chair";
}

function isSharpRectangle(points: Vec2[]) {
  return points.length === 4;
}

function removeDuplicateClosingPoint(points: Vec2[]) {
  if (points.length < 2) {
    return points;
  }

  const first = points[0];
  const last = points[points.length - 1];

  if (Math.abs(first.x - last.x) < 0.0001 && Math.abs(first.z - last.z) < 0.0001) {
    return points.slice(0, -1);
  }

  return points;
}

function getViewBoxBounds(viewBox: [number, number, number, number], options: SvgImportOptions) {
  const [x, y, width, height] = viewBox;

  return getBounds([
    normalizeSvgPoint(x, y, viewBox, options.targetSceneSize),
    normalizeSvgPoint(x + width, y + height, viewBox, options.targetSceneSize),
  ]);
}
