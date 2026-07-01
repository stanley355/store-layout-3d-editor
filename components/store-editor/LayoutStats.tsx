import type { StoreLayout } from "@/types/store-layout";
import { getLayoutStats } from "@/lib/scene/layout-counts";

type LayoutStatsProps = {
  layout: StoreLayout | null;
};

export function LayoutStats({ layout }: LayoutStatsProps) {
  const stats = getLayoutStats(layout);

  return (
    <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <Stat label="Objects" testId="layout-object-count" value={stats.objects} />
      <Stat label="Chair" value={stats.chairs} />
      <Stat label="Table" value={stats.tables} />
      <Stat label="Showcase" value={stats.showcases} />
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
