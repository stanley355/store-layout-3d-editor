import { useMemo, type RefObject } from "react";
import { Html } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import type { LayoutObject } from "@/types/store-layout";
import { getHeatmapDiskGeometryArgs, getHeatmapRingPosition } from "@/lib/scene/heatmap-layout";
import { createExtrudedLayoutGeometry } from "@/lib/scene/shape";

type LayoutMeshProps = {
  object: LayoutObject;
  selected: boolean;
  htmlPortal: RefObject<HTMLElement>;
  onSelect: (object: LayoutObject) => void;
};

export function LayoutMesh({ object, selected, htmlPortal, onSelect }: LayoutMeshProps) {
  const geometry = useMemo(() => createExtrudedLayoutGeometry(object), [object]);

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();

    if (object.selectable) {
      onSelect(object);
    }
  }

  return (
    <group>
      {object.heatmapEnabled ? <HeatmapRing object={object} /> : null}
      <mesh
        castShadow={object.kind !== "floor"}
        receiveShadow
        geometry={geometry}
        onClick={handleClick}
      >
        <meshStandardMaterial
          color={selected ? "#facc15" : object.displayColor}
          emissive={selected ? "#5c4600" : "#000000"}
          metalness={0.05}
          roughness={0.72}
        />
      </mesh>
      {object.countable && object.showFloatingCard ? (
        <ZoneFloatingCard htmlPortal={htmlPortal} object={object} />
      ) : null}
    </group>
  );
}

function ZoneFloatingCard({
  object,
  htmlPortal,
}: {
  object: LayoutObject;
  htmlPortal: RefObject<HTMLElement>;
}) {
  const y = object.elevation + object.height + 0.75;

  return (
    <Html
      center
      distanceFactor={14}
      position={[object.bounds.center.x, y, object.bounds.center.z]}
      portal={htmlPortal}
      zIndexRange={[100, 0]}
    >
      <div
        className="min-w-32 rounded-md border border-zinc-200 bg-white/95 px-3 py-2 text-center text-zinc-950 shadow-lg backdrop-blur"
        data-testid="zone-floating-card"
      >
        <p className="max-w-40 truncate text-sm font-semibold">{object.zoneLabel}</p>
        {object.metrics.length > 0 ? (
          <div className="mt-1 space-y-0.5">
            {object.metrics.map((metric) => (
              <p key={metric.id} className="flex justify-between gap-3 text-xs text-zinc-600">
                <span className="max-w-24 truncate">{metric.label}</span>
                <span className="font-medium text-zinc-900">{metric.value}</span>
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </Html>
  );
}

function HeatmapRing({ object }: { object: LayoutObject }) {
  const intensity = Math.max(0, Math.min(1, object.heatmapIntensity));
  const color = intensity > 0.66 ? "#ef4444" : intensity > 0.33 ? "#f59e0b" : "#22c55e";

  return (
    <mesh
      position={getHeatmapRingPosition(object)}
      rotation={[-Math.PI / 2, 0, 0]}
      raycast={() => null}
      renderOrder={2}
    >
      <circleGeometry args={getHeatmapDiskGeometryArgs(object)} />
      <meshBasicMaterial
        color={color}
        depthWrite={false}
        opacity={0.18 + intensity * 0.22}
        transparent
      />
    </mesh>
  );
}
