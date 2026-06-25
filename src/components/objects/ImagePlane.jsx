import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";

function normalizeScale(scale) {
  if (Array.isArray(scale)) {
    return scale;
  }

  return [scale, scale, scale];
}

export default function ImagePlane({
  src,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  size = [1, 1],
  fallbackColor = "#e2e8f0",
  fallbackChildren = null,
}) {
  const [texture, setTexture] = useState(null);
  const [failed, setFailed] = useState(false);
  const planeScale = useMemo(() => normalizeScale(scale), [scale]);

  useEffect(() => {
    let mounted = true;
    let loadedTexture = null;

    setTexture(null);
    setFailed(false);

    if (!src) {
      setFailed(true);
      return undefined;
    }

    const loader = new THREE.TextureLoader();
    loader.load(
      src,
      (nextTexture) => {
        loadedTexture = nextTexture;
        nextTexture.colorSpace = THREE.SRGBColorSpace;
        nextTexture.anisotropy = 4;
        nextTexture.needsUpdate = true;

        if (mounted) {
          setTexture(nextTexture);
        } else {
          nextTexture.dispose();
        }
      },
      undefined,
      () => {
        if (mounted) {
          setFailed(true);
        }
      },
    );

    return () => {
      mounted = false;
      if (loadedTexture) {
        loadedTexture.dispose();
      }
    };
  }, [src]);

  const showFallback = failed || !texture;

  return (
    <group position={position} rotation={rotation} scale={planeScale}>
      <mesh castShadow receiveShadow>
        <planeGeometry args={size} />
        {showFallback ? (
          <meshStandardMaterial color={fallbackColor} roughness={0.72} side={THREE.DoubleSide} />
        ) : (
          <meshBasicMaterial map={texture} transparent alphaTest={0.02} side={THREE.DoubleSide} toneMapped={false} />
        )}
      </mesh>
      {showFallback ? fallbackChildren : null}
    </group>
  );
}
