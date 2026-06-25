import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { TOUCH } from "three";
import { CAMERA } from "../../config/gameConfig.js";

export default function CameraRig() {
  return (
    <>
      <PerspectiveCamera makeDefault position={CAMERA.position} fov={CAMERA.fov} />
      <OrbitControls
        makeDefault
        target={CAMERA.target}
        enablePan={false}
        enableZoom
        enableRotate
        minDistance={5.5}
        maxDistance={11}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.35}
        minAzimuthAngle={-Math.PI / 4}
        maxAzimuthAngle={Math.PI / 4}
        zoomSpeed={0.8}
        rotateSpeed={0.45}
        touches={{
          ONE: TOUCH.ROTATE,
          TWO: TOUCH.DOLLY_ROTATE,
        }}
      />
    </>
  );
}
