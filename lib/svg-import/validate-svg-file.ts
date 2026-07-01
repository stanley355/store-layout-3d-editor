import type { SvgImportOptions } from "@/types/store-layout";
import { formatBytes } from "./format-bytes";

export function validateSvgFile(file: File, options: SvgImportOptions) {
  const hasSvgName = file.name.toLowerCase().endsWith(".svg");
  const hasSvgType = file.type === "image/svg+xml" || file.type === "";

  if (!hasSvgName || !hasSvgType) {
    return "Upload an .svg file.";
  }

  if (file.size > options.maxFileSizeBytes) {
    return `SVG file is larger than ${formatBytes(options.maxFileSizeBytes)}.`;
  }

  return null;
}
