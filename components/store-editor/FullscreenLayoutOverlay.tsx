"use client";

import { Focus, X } from "lucide-react";
import type { LayoutObject, StoreLayout } from "@/types/store-layout";
import { ObjectLegend } from "@/components/inspector/ObjectLegend";
import { StoreViewport } from "@/components/viewport/StoreViewport";

type FullscreenLayoutOverlayProps = {
  layout: StoreLayout;
  selectedObjectId: string | null;
  fitSignal: number;
  onClose: () => void;
  onFitView: () => void;
  onSelectObject: (object: LayoutObject | null) => void;
};

export function FullscreenLayoutOverlay({
  layout,
  selectedObjectId,
  fitSignal,
  onClose,
  onFitView,
  onSelectObject,
}: FullscreenLayoutOverlayProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-zinc-950 p-4 text-white"
      data-testid="fullscreen-layout"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-normal text-emerald-300">
            Fullscreen layout
          </p>
          <h2 className="text-lg font-semibold">{layout.source.fileName}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="inline-flex h-9 items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 text-sm font-medium text-white transition hover:bg-white/20"
            type="button"
            onClick={onFitView}
          >
            <Focus aria-hidden="true" size={16} />
            Fit view
          </button>
          <button
            className="inline-flex h-9 items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 text-sm font-medium text-white transition hover:bg-white/20"
            type="button"
            onClick={onClose}
          >
            <X aria-hidden="true" size={16} />
            Close
          </button>
        </div>
      </div>
      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <StoreViewport
          className="h-full min-h-[360px]"
          fitSignal={fitSignal}
          layout={layout}
          selectedObjectId={selectedObjectId}
          onSelectObject={onSelectObject}
        />
        <div className="text-zinc-950">
          <ObjectLegend />
        </div>
      </div>
    </div>
  );
}
