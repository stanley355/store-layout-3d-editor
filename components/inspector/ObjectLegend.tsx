import { LEGEND_ENTRIES } from "@/lib/svg-import/config";

export function ObjectLegend() {
  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm" data-testid="legend">
      <h2 className="text-sm font-semibold text-zinc-950">Legend</h2>
      <div className="mt-3 space-y-2">
        {LEGEND_ENTRIES.map((entry) => (
          <div key={entry.kind} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-sm" style={{ backgroundColor: entry.color }} />
              <span className="text-sm text-zinc-700">{entry.label}</span>
            </div>
            <span className="text-xs font-medium text-zinc-500">{entry.color}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
