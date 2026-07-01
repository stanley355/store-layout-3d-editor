import type { LayoutObjectKind } from "@/types/store-layout";
import { COLOR_KIND_MAP } from "./config";

type SvgPathStyle = {
  fill?: string;
  stroke?: string;
};

export function normalizeColor(color: string | undefined) {
  if (!color || color === "none") {
    return null;
  }

  if (color.startsWith("#")) {
    return color.toUpperCase();
  }

  return null;
}

export function classifySvgStyle(style: SvgPathStyle): {
  kind: LayoutObjectKind;
  sourceColor: string;
} | null {
  const color = normalizeColor(style.fill) ?? normalizeColor(style.stroke);

  if (!color) {
    return null;
  }

  const kind = COLOR_KIND_MAP[color];

  if (!kind) {
    return null;
  }

  return { kind, sourceColor: color };
}
