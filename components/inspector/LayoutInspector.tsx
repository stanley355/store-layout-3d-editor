import { Plus, Trash2 } from "lucide-react";
import type { LayoutObject, StoreLayout, ZoneMetric } from "@/types/store-layout";
import { InspectorRow } from "./InspectorRow";

type LayoutInspectorProps = {
  layout: StoreLayout | null;
  selectedObject: LayoutObject | null;
  onUpdateObject: (objectId: string, updates: Partial<LayoutObject>) => void;
};

export function LayoutInspector({ layout, selectedObject, onUpdateObject }: LayoutInspectorProps) {
  function updateSelectedObject(updates: Partial<LayoutObject>) {
    if (selectedObject) {
      onUpdateObject(selectedObject.id, updates);
    }
  }

  function updateDisplayColor(value: string) {
    const normalizedColor = normalizeHexColor(value);

    if (normalizedColor) {
      updateSelectedObject({ displayColor: normalizedColor });
    }
  }

  function updateMetric(metricId: string, updates: Partial<ZoneMetric>) {
    if (!selectedObject) {
      return;
    }

    updateSelectedObject({
      metrics: selectedObject.metrics.map((metric) =>
        metric.id === metricId ? { ...metric, ...updates } : metric,
      ),
    });
  }

  function addMetric() {
    if (!selectedObject) {
      return;
    }

    updateSelectedObject({
      metrics: [
        ...selectedObject.metrics,
        {
          id: `metric-${Date.now()}`,
          label: "Metric",
          value: "",
        },
      ],
    });
  }

  function removeMetric(metricId: string) {
    if (!selectedObject) {
      return;
    }

    updateSelectedObject({
      metrics: selectedObject.metrics.filter((metric) => metric.id !== metricId),
    });
  }

  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-zinc-950">Inspector</h2>
      {selectedObject ? (
        <div className="mt-3">
          <div className="flex items-center gap-2">
            <span
              className="size-3 rounded-sm"
              style={{ backgroundColor: selectedObject.displayColor }}
            />
            <p className="text-sm font-medium text-zinc-900">{selectedObject.zoneLabel}</p>
          </div>
          {selectedObject.countable ? (
            <div className="mt-4 space-y-4">
              <label className="block">
                <span className="text-xs font-medium uppercase tracking-normal text-zinc-500">
                  Zone label
                </span>
                <input
                  className="mt-1 h-9 w-full rounded-md border border-zinc-200 px-3 text-sm text-zinc-950 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  type="text"
                  value={selectedObject.zoneLabel}
                  onChange={(event) => updateSelectedObject({ zoneLabel: event.target.value })}
                />
              </label>
              <div>
                <span className="text-xs font-medium uppercase tracking-normal text-zinc-500">
                  Display color
                </span>
                <div className="mt-1 grid grid-cols-[44px_minmax(0,1fr)] gap-2">
                  <label className="min-w-0">
                    <span className="sr-only">Display color picker</span>
                    <input
                      aria-label="Display color picker"
                      className="h-10 w-full rounded-md border border-zinc-200 bg-white p-1"
                      type="color"
                      value={selectedObject.displayColor}
                      onChange={(event) => updateDisplayColor(event.target.value)}
                    />
                  </label>
                  <label className="min-w-0">
                    <span className="sr-only">Display color hex</span>
                    <input
                      aria-label="Display color hex"
                      className="h-10 w-full rounded-md border border-zinc-200 px-3 font-mono text-sm uppercase text-zinc-950 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                      type="text"
                      defaultValue={selectedObject.displayColor}
                      key={`${selectedObject.id}-${selectedObject.displayColor}`}
                      onChange={(event) => updateDisplayColor(event.target.value)}
                    />
                  </label>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium uppercase tracking-normal text-zinc-500">
                    Metrics
                  </p>
                  <button
                    className="inline-flex size-8 items-center justify-center rounded-md border border-zinc-200 text-zinc-700 transition hover:bg-zinc-50"
                    type="button"
                    onClick={addMetric}
                    aria-label="Add metric"
                  >
                    <Plus aria-hidden="true" size={16} />
                  </button>
                </div>
                <div className="mt-2 space-y-2">
                  {selectedObject.metrics.length > 0 ? (
                    selectedObject.metrics.map((metric) => (
                      <div key={metric.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_32px] gap-2">
                        <label className="min-w-0">
                          <span className="sr-only">Metric label</span>
                          <input
                            aria-label="Metric label"
                            className="h-9 w-full rounded-md border border-zinc-200 px-2 text-sm text-zinc-950 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            type="text"
                            value={metric.label}
                            onChange={(event) => updateMetric(metric.id, { label: event.target.value })}
                          />
                        </label>
                        <label className="min-w-0">
                          <span className="sr-only">Metric value</span>
                          <input
                            aria-label="Metric value"
                            className="h-9 w-full rounded-md border border-zinc-200 px-2 text-sm text-zinc-950 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            type="text"
                            value={metric.value}
                            onChange={(event) => updateMetric(metric.id, { value: event.target.value })}
                          />
                        </label>
                        <button
                          className="inline-flex size-9 items-center justify-center rounded-md border border-zinc-200 text-zinc-500 transition hover:bg-red-50 hover:text-red-700"
                          type="button"
                          onClick={() => removeMetric(metric.id)}
                          aria-label={`Remove ${metric.label}`}
                        >
                          <Trash2 aria-hidden="true" size={15} />
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="rounded-md bg-zinc-50 px-3 py-2 text-sm text-zinc-500">
                      No metrics added.
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-3 rounded-md border border-zinc-200 p-3">
                <label className="flex items-center justify-between gap-3 text-sm text-zinc-700">
                  <span>Show floating card</span>
                  <input
                    className="size-4 accent-emerald-600"
                    type="checkbox"
                    checked={selectedObject.showFloatingCard}
                    onChange={(event) => updateSelectedObject({ showFloatingCard: event.target.checked })}
                  />
                </label>
                <label className="flex items-center justify-between gap-3 text-sm text-zinc-700">
                  <span>Show heatmap</span>
                  <input
                    className="size-4 accent-emerald-600"
                    type="checkbox"
                    checked={selectedObject.heatmapEnabled}
                    onChange={(event) => updateSelectedObject({ heatmapEnabled: event.target.checked })}
                  />
                </label>
                <label className="block text-sm text-zinc-700">
                  <span>Heatmap intensity</span>
                  <input
                    className="mt-2 w-full accent-emerald-600"
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={selectedObject.heatmapIntensity}
                    onChange={(event) =>
                      updateSelectedObject({ heatmapIntensity: Number(event.target.value) })
                    }
                  />
                </label>
              </div>
            </div>
          ) : (
            <div className="mt-3">
              <InspectorRow label="Kind" value={selectedObject.kind} />
              <InspectorRow label="Source color" value={selectedObject.sourceColor} />
              <InspectorRow label="Display color" value={selectedObject.displayColor} />
            </div>
          )}
        </div>
      ) : (
        <p className="mt-3 text-sm leading-6 text-zinc-600">
          {layout ? "Select a 3D object to inspect its generated dimensions." : "Upload a layout to inspect generated objects."}
        </p>
      )}
    </section>
  );
}

function normalizeHexColor(value: string) {
  const trimmedValue = value.trim();
  const hexValue = trimmedValue.startsWith("#") ? trimmedValue.slice(1) : trimmedValue;

  if (!/^[0-9a-fA-F]{6}$/.test(hexValue)) {
    return null;
  }

  return `#${hexValue}`;
}
