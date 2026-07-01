export function EditorHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white px-5 py-4">
      <div className="flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-normal text-emerald-700">
            3D Store Layout Editor
          </p>
          <h1 className="text-2xl font-semibold tracking-normal text-zinc-950">
            SVG to 3D store layout
          </h1>
        </div>
        <p className="max-w-2xl text-sm leading-6 text-zinc-600">
          Import a color-coded SVG plan, inspect generated geometry, and prepare the model for future
          visitor heatmap overlays.
        </p>
      </div>
    </header>
  );
}
