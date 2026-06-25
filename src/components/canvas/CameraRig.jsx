import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useCallback, useState } from "react";
import { TOUCH } from "three";
import { CAMERA } from "../../config/gameConfig.js";

export default function CameraRig() {
  const { gl } = useThree();
  const [controlsCamera, setControlsCamera] = useState(null);
  const handleCameraRef = useCallback((camera) => {
    if (camera) {
      setControlsCamera(camera);
    }
  }, []);

  return (
    <>
      <PerspectiveCamera ref={handleCameraRef} makeDefault position={CAMERA.position} fov={CAMERA.fov} />
      {controlsCamera ? (
        <OrbitControls
          makeDefault
          args={[controlsCamera, gl.domElement]}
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
      ) : null}
    </>
  );
}
