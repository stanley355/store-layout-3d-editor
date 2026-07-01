import { Download, Focus, Maximize2, RotateCcw, Trash2 } from "lucide-react";

type ViewportToolbarProps = {
  hasLayout: boolean;
  onExportJson: () => void;
  onFitView: () => void;
  onOpenFullscreen: () => void;
  onClear: () => void;
};

export function ViewportToolbar({
  hasLayout,
  onExportJson,
  onFitView,
  onOpenFullscreen,
  onClear,
}: ViewportToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        className="inline-flex h-9 items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
        type="button"
        onClick={onFitView}
        disabled={!hasLayout}
      >
        <Focus aria-hidden="true" size={16} />
        Fit view
      </button>
      <button
        className="inline-flex h-9 items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
        type="button"
        onClick={onOpenFullscreen}
        disabled={!hasLayout}
      >
        <Maximize2 aria-hidden="true" size={16} />
        Fullscreen
      </button>
      <button
        className="inline-flex h-9 items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
        type="button"
        onClick={onFitView}
        disabled={!hasLayout}
      >
        <RotateCcw aria-hidden="true" size={16} />
        Reset
      </button>
      <button
        className="inline-flex h-9 items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
        type="button"
        onClick={onExportJson}
        disabled={!hasLayout}
      >
        <Download aria-hidden="true" size={16} />
        Export JSON
      </button>
      <button
        className="inline-flex h-9 items-center gap-2 rounded-md border border-red-200 bg-white px-3 text-sm font-medium text-red-700 shadow-sm transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
        type="button"
        onClick={onClear}
        disabled={!hasLayout}
      >
        <Trash2 aria-hidden="true" size={16} />
        Clear
      </button>
    </div>
  );
}
