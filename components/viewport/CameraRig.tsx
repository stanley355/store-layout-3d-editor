import { useEffect, useRef } from "react";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import type { OrbitControls as OrbitControlsType } from "three-stdlib";
import type { StoreLayout } from "@/types/store-layout";

type CameraRigProps = {
  layout: StoreLayout | null;
  fitSignal: number;
};

export function CameraRig({ layout, fitSignal }: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsType | null>(null);
  const { camera } = useThree();

  useEffect(() => {
    if (!layout) {
      camera.position.set(18, 20, 18);
      controlsRef.current?.target.set(0, 0, 0);
      controlsRef.current?.update();
      return;
    }

    const radius = Math.max(layout.bounds.width, layout.bounds.depth, 10);
    camera.position.set(radius * 0.8, radius * 0.9, radius * 0.8);
    controlsRef.current?.target.set(layout.bounds.center.x, 0, layout.bounds.center.z);
    controlsRef.current?.update();
  }, [camera, fitSignal, layout]);

  return (
    <>
      <PerspectiveCamera makeDefault fov={45} position={[18, 20, 18]} />
      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.08}
        maxPolarAngle={Math.PI / 2.1}
        minDistance={4}
        maxDistance={90}
      />
    </>
  );
}
