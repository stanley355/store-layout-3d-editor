import type { LayoutObject, StoreLayout } from "@/types/store-layout";
import { InspectorRow } from "./InspectorRow";

type LayoutInspectorProps = {
  layout: StoreLayout | null;
  selectedObject: LayoutObject | null;
};

export function LayoutInspector({ layout, selectedObject }: LayoutInspectorProps) {
  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-zinc-950">Inspector</h2>
      {selectedObject ? (
        <div className="mt-3">
          <div className="flex items-center gap-2">
            <span
              className="size-3 rounded-sm"
              style={{ backgroundColor: selectedObject.sourceColor }}
            />
            <p className="text-sm font-medium text-zinc-900">{selectedObject.label}</p>
          </div>
          <div className="mt-3">
            <InspectorRow label="Kind" value={selectedObject.kind} />
            <InspectorRow label="Color" value={selectedObject.sourceColor} />
            <InspectorRow label="Width" value={`${selectedObject.bounds.width.toFixed(2)} u`} />
            <InspectorRow label="Depth" value={`${selectedObject.bounds.depth.toFixed(2)} u`} />
            <InspectorRow label="Height" value={`${selectedObject.height.toFixed(2)} u`} />
          </div>
        </div>
      ) : (
        <p className="mt-3 text-sm leading-6 text-zinc-600">
          {layout ? "Select a 3D object to inspect its generated dimensions." : "Upload a layout to inspect generated objects."}
        </p>
      )}
    </section>
  );
}
