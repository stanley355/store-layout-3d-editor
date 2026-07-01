export function EmptyViewportState() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
      <div className="max-w-sm rounded-lg border border-zinc-200 bg-white/90 p-5 text-center shadow-sm backdrop-blur">
        <p className="text-sm font-semibold text-zinc-950">No layout imported</p>
        <p className="mt-2 text-sm leading-6 text-zinc-600">
          Upload an SVG store plan to generate selectable 3D geometry.
        </p>
      </div>
    </div>
  );
}
