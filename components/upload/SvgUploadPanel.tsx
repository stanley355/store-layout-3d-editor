"use client";

import { FileUp } from "lucide-react";
import { DEFAULT_SVG_IMPORT_OPTIONS } from "@/lib/svg-import/config";
import { validateSvgFile } from "@/lib/svg-import/validate-svg-file";

type SvgUploadPanelProps = {
  error: string | null;
  onSvgTextLoaded: (svgText: string, fileName: string) => void;
  onError?: (message: string) => void;
};

export function SvgUploadPanel({ error, onSvgTextLoaded, onError }: SvgUploadPanelProps) {
  async function handleFiles(files: FileList | null) {
    const file = files?.[0];

    if (!file) {
      return;
    }

    const validationError = validateSvgFile(file, DEFAULT_SVG_IMPORT_OPTIONS);

    if (validationError) {
      onError?.(validationError);
      return;
    }

    onSvgTextLoaded(await file.text(), file.name);
  }

  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-emerald-50 text-emerald-700">
          <FileUp aria-hidden="true" size={20} />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-zinc-950">Import SVG layout</h2>
          <p className="mt-1 text-sm leading-6 text-zinc-600">
            Upload a color-coded store plan to generate a 3D layout.
          </p>
        </div>
      </div>
      <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-zinc-300 bg-zinc-50 px-4 py-6 text-center transition hover:border-emerald-500 hover:bg-emerald-50">
        <span className="text-sm font-medium text-zinc-900">Choose SVG file</span>
        <span className="mt-1 text-xs text-zinc-500">Maximum 5 MB</span>
        <input
          aria-label="Upload SVG layout"
          className="sr-only"
          type="file"
          accept=".svg,image/svg+xml"
          onChange={(event) => void handleFiles(event.currentTarget.files)}
        />
      </label>
      {error ? (
        <p className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      ) : null}
    </section>
  );
}
