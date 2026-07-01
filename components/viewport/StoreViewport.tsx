"use client";

import { Canvas } from "@react-three/fiber";
import { Grid, Environment } from "@react-three/drei";
import type { LayoutObject, StoreLayout } from "@/types/store-layout";
import { CameraRig } from "./CameraRig";
import { EmptyViewportState } from "./EmptyViewportState";
import { LayoutMesh } from "./LayoutMesh";

type StoreViewportProps = {
  layout: StoreLayout | null;
  selectedObjectId: string | null;
  wireframe: boolean;
  fitSignal: number;
  onSelectObject: (object: LayoutObject | null) => void;
};

export function StoreViewport({
  layout,
  selectedObjectId,
  wireframe,
  fitSignal,
  onSelectObject,
}: StoreViewportProps) {
  return (
    <div
      className="relative h-[480px] overflow-hidden rounded-lg border border-zinc-200 bg-slate-50 shadow-sm"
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
            wireframe={wireframe}
            onSelect={onSelectObject}
          />
        ))}
      </Canvas>
      {!layout ? <EmptyViewportState /> : null}
    </div>
  );
}
