"use client";

import { useMemo, useState } from "react";
import type { LayoutObject, StoreLayout } from "@/types/store-layout";
import { getLayoutExportFileName, serializeLayoutForExport } from "@/lib/layout-export/serialize-layout";
import { importSvgText } from "@/lib/svg-import/import-svg-text";
import { DEFAULT_SVG_IMPORT_OPTIONS } from "@/lib/svg-import/config";
import { LayoutInspector } from "@/components/inspector/LayoutInspector";
import { ObjectLegend } from "@/components/inspector/ObjectLegend";
import { SvgUploadPanel } from "@/components/upload/SvgUploadPanel";
import { StoreViewport } from "@/components/viewport/StoreViewport";
import { EditorHeader } from "./EditorHeader";
import { FullscreenLayoutOverlay } from "./FullscreenLayoutOverlay";
import { LayoutStats } from "./LayoutStats";
import { ViewportToolbar } from "./ViewportToolbar";

export function StoreEditor() {
  const [layout, setLayout] = useState<StoreLayout | null>(null);
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [fitSignal, setFitSignal] = useState(0);

  const selectedObject = useMemo(
    () => layout?.objects.find((object) => object.id === selectedObjectId) ?? null,
    [layout, selectedObjectId],
  );

  function handleSvgTextLoaded(svgText: string, fileName: string) {
    try {
      const importedLayout = importSvgText(svgText, DEFAULT_SVG_IMPORT_OPTIONS, fileName);
      setLayout(importedLayout);
      setSelectedObjectId(null);
      setError(null);
      setFitSignal((value) => value + 1);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to import SVG layout.");
    }
  }

  function handleSelectObject(object: LayoutObject | null) {
    setSelectedObjectId(object?.id ?? null);
  }

  function handleUpdateObject(objectId: string, updates: Partial<LayoutObject>) {
    setLayout((currentLayout) => {
      if (!currentLayout) {
        return currentLayout;
      }

      return {
        ...currentLayout,
        objects: currentLayout.objects.map((object) =>
          object.id === objectId ? { ...object, ...updates } : object,
        ),
      };
    });
  }

  function handleExportJson() {
    if (!layout) {
      return;
    }

    const serializedLayout = serializeLayoutForExport(layout);
    const blob = new Blob([JSON.stringify(serializedLayout, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = getLayoutExportFileName(layout.source.fileName);
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleClear() {
    setLayout(null);
    setSelectedObjectId(null);
    setError(null);
    setFullscreenOpen(false);
  }

  return (
    <div className="flex min-h-screen flex-col bg-zinc-100 text-zinc-950">
      <EditorHeader />
      <main className="grid flex-1 gap-5 p-5 xl:grid-cols-[320px_minmax(0,1fr)_320px]">
        <aside className="space-y-4">
          <SvgUploadPanel
            error={error}
            onError={setError}
            onSvgTextLoaded={handleSvgTextLoaded}
          />
          <ObjectLegend />
        </aside>
        <section className="min-w-0 space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-zinc-950">3D viewport</h2>
              <p className="text-sm text-zinc-600">
                {layout ? layout.source.fileName : "Waiting for an SVG upload"}
              </p>
            </div>
            <ViewportToolbar
              hasLayout={Boolean(layout)}
              onClear={handleClear}
              onExportJson={handleExportJson}
              onFitView={() => setFitSignal((value) => value + 1)}
              onOpenFullscreen={() => setFullscreenOpen(true)}
            />
          </div>
          <StoreViewport
            fitSignal={fitSignal}
            layout={layout}
            selectedObjectId={selectedObjectId}
            onSelectObject={handleSelectObject}
          />
        </section>
        <aside className="space-y-4">
          <LayoutStats layout={layout} />
          <LayoutInspector
            layout={layout}
            selectedObject={selectedObject}
            onUpdateObject={handleUpdateObject}
          />
        </aside>
      </main>
      {layout && fullscreenOpen ? (
        <FullscreenLayoutOverlay
          fitSignal={fitSignal}
          layout={layout}
          selectedObjectId={selectedObjectId}
          onClose={() => setFullscreenOpen(false)}
          onFitView={() => setFitSignal((value) => value + 1)}
          onSelectObject={handleSelectObject}
        />
      ) : null}
    </div>
  );
}
