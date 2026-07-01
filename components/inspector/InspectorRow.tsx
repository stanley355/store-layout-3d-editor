type InspectorRowProps = {
  label: string;
  value: string;
};

export function InspectorRow({ label, value }: InspectorRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-zinc-100 py-2 last:border-b-0">
      <span className="text-xs font-medium uppercase tracking-normal text-zinc-500">{label}</span>
      <span className="text-right text-sm font-medium text-zinc-900">{value}</span>
    </div>
  );
}
