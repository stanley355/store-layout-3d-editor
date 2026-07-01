"use client";

import { useRef, type RefObject } from "react";
import { Canvas } from "@react-three/fiber";
import { Grid, Environment } from "@react-three/drei";
import type { LayoutObject, StoreLayout } from "@/types/store-layout";
import { CameraRig } from "./CameraRig";
import { EmptyViewportState } from "./EmptyViewportState";
import { LayoutMesh } from "./LayoutMesh";

type StoreViewportProps = {
  layout: StoreLayout | null;
  selectedObjectId: string | null;
  fitSignal: number;
  className?: string;
  onSelectObject: (object: LayoutObject | null) => void;
};

export function StoreViewport({
  layout,
  selectedObjectId,
  fitSignal,
  className = "h-[480px]",
  onSelectObject,
}: StoreViewportProps) {
  const viewportRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={viewportRef}
      className={`relative overflow-hidden rounded-lg border border-zinc-200 bg-slate-50 shadow-sm ${className}`}
      data-testid="store-viewport"
    >
      <Canvas
        shadows
        gl={{ antialias: true, preserveDrawingBuffer: true }}
        onPointerMissed={() => onSelectObject(null)}
      >
        <color attach="background" args={["#f8fafc"]} />
        <ambientLight intensity={0.7} />
        <directionalLight castShadow position={[12, 18, 10]} intensity={1.4} />
        <Environment preset="city" />
        <CameraRig layout={layout} fitSignal={fitSignal} />
        <Grid
          args={[40, 40]}
          cellColor="#d4d4d8"
          cellSize={1}
          fadeDistance={45}
          fadeStrength={1}
          sectionColor="#a1a1aa"
          sectionSize={5}
        />
        {layout?.objects.map((object) => (
          <LayoutMesh
            key={object.id}
            object={object}
            selected={object.id === selectedObjectId}
            htmlPortal={viewportRef as RefObject<HTMLElement>}
            onSelect={onSelectObject}
          />
        ))}
      </Canvas>
      {!layout ? <EmptyViewportState /> : null}
    </div>
  );
}
