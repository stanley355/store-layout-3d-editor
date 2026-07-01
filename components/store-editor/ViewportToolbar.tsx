import { Box, Focus, RotateCcw, Trash2 } from "lucide-react";

type ViewportToolbarProps = {
  hasLayout: boolean;
  wireframe: boolean;
  onToggleWireframe: () => void;
  onFitView: () => void;
  onClear: () => void;
};

export function ViewportToolbar({
  hasLayout,
  wireframe,
  onToggleWireframe,
  onFitView,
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
        onClick={onToggleWireframe}
        disabled={!hasLayout}
      >
        <Box aria-hidden="true" size={16} />
        {wireframe ? "Solid" : "Wireframe"}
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
