import type { StoreLayout } from "@/types/store-layout";

type LayoutStatsProps = {
  layout: StoreLayout | null;
};

export function LayoutStats({ layout }: LayoutStatsProps) {
  const counts = layout?.objects.reduce<Record<string, number>>((accumulator, object) => {
    accumulator[object.kind] = (accumulator[object.kind] ?? 0) + 1;
    return accumulator;
  }, {});

  return (
    <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <Stat label="Objects" testId="layout-object-count" value={layout?.objects.length ?? 0} />
      <Stat label="Floors" value={counts?.floor ?? 0} />
      <Stat label="Walls" value={counts?.wall ?? 0} />
      <Stat label="Fixtures" value={counts?.fixture ?? 0} />
    </section>
  );
}

function Stat({ label, value, testId }: { label: string; value: number; testId?: string }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-normal text-zinc-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-zinc-950" data-testid={testId}>
        {value}
      </p>
    </div>
  );
}
