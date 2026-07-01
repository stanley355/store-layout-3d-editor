import { COLOR_KIND_MAP } from "@/lib/svg-import/config";

export function ObjectLegend() {
  const entries = Object.entries(COLOR_KIND_MAP);

  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-zinc-950">Color rules</h2>
      <div className="mt-3 space-y-2">
        {entries.map(([color, kind]) => (
          <div key={color} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-sm" style={{ backgroundColor: color }} />
              <span className="text-sm text-zinc-700">{kind}</span>
            </div>
            <span className="text-xs font-medium text-zinc-500">{color}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
