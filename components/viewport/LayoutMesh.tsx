import { useMemo } from "react";
import type { ThreeEvent } from "@react-three/fiber";
import type { LayoutObject } from "@/types/store-layout";
import { createExtrudedLayoutGeometry } from "@/lib/scene/shape";
import { LAYOUT_MATERIAL_COLORS } from "./layout-colors";

type LayoutMeshProps = {
  object: LayoutObject;
  selected: boolean;
  wireframe: boolean;
  onSelect: (object: LayoutObject) => void;
};

export function LayoutMesh({ object, selected, wireframe, onSelect }: LayoutMeshProps) {
  const geometry = useMemo(() => createExtrudedLayoutGeometry(object), [object]);

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();

    if (object.selectable) {
      onSelect(object);
    }
  }

  return (
    <mesh
      castShadow={object.kind !== "floor"}
      receiveShadow
      geometry={geometry}
      onClick={handleClick}
    >
      <meshStandardMaterial
        color={selected ? "#facc15" : LAYOUT_MATERIAL_COLORS[object.kind]}
        emissive={selected ? "#5c4600" : "#000000"}
        metalness={0.05}
        roughness={0.72}
        wireframe={wireframe}
      />
    </mesh>
  );
}
