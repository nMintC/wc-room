import { useGLTF } from "@react-three/drei";
import { Component, Suspense, useMemo } from "react";
import * as THREE from "three";
import { ASSETS } from "../../config/assetConfig.js";
import { Box, Sphere } from "./SimpleFurniture.jsx";

// Fallback: only shown when GLB fails to load (error or network failure)
function PrimitiveMascotFallback() {
  return (
    <group>
      <Sphere position={[0, 0.32, 0]} scale={[0.17, 0.22, 0.14]} color="#2563eb" roughness={0.62} />
      <Sphere position={[0, 0.62, 0]} scale={[0.16, 0.16, 0.16]} color="#93c5fd" roughness={0.58} />
      <Sphere position={[-0.07, 0.65, 0.13]} scale={[0.022, 0.022, 0.018]} color="#111827" />
      <Sphere position={[0.07, 0.65, 0.13]} scale={[0.022, 0.022, 0.018]} color="#111827" />
      <Sphere position={[-0.2, 0.34, 0]} scale={[0.055, 0.11, 0.055]} color="#7c3aed" />
      <Sphere position={[0.2, 0.34, 0]} scale={[0.055, 0.11, 0.055]} color="#7c3aed" />
      <Box position={[-0.08, 0.07, 0]} scale={[0.08, 0.12, 0.08]} color="#1d4ed8" />
      <Box position={[0.08, 0.07, 0]} scale={[0.08, 0.12, 0.08]} color="#1d4ed8" />
    </group>
  );
}

class MascotErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

function MascotModelInner({ modelPath }) {
  const { scene } = useGLTF(modelPath);

  const normalizedScene = useMemo(() => {
    const clone = scene.clone(true);

    // Centre the model on its base so it sits on Y=0
    const bounds = new THREE.Box3().setFromObject(clone);
    const center = bounds.getCenter(new THREE.Vector3());
    clone.position.set(-center.x, -bounds.min.y, -center.z);

    clone.traverse((child) => {
      if (!child.isMesh) return;

      child.castShadow = true;
      child.receiveShadow = true;

      // Fix material brightness – handle both single and multi-material meshes
      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material];

      materials.forEach((mat) => {
        if (!mat) return;

        // Reduce metalness so the mesh doesn't appear mirror-dark
        if ("metalness" in mat) mat.metalness = 0;

        // Moderate roughness for soft look
        if ("roughness" in mat) mat.roughness = 0.55;

        // Apply a light blue-white tint only when the material has no texture map
        // (preserves painted/baked textures while brightening untextured surfaces)
        if (!mat.map && "color" in mat) {
          mat.color.set("#b7d8ff");
        }

        // Subtle emissive so the model stays readable in low-light areas
        if ("emissive" in mat) {
          mat.emissive.set("#0b3cff");
        }

        if ("emissiveIntensity" in mat) {
          mat.emissiveIntensity = 0.12;
        }

        mat.needsUpdate = true;
      });
    });

    return clone;
  }, [scene]);

  return <primitive object={normalizedScene} />;
}

export default function MascotModel({
  position = [1.35, 0, 0.75],
  rotation = [0, -0.5, 0],
  scale = 0.35,
}) {
  return (
    <group position={position} rotation={rotation} scale={[scale, scale, scale]}>
      {/* Small soft point light aimed directly at the mascot – does not flood the room */}
      <pointLight
        position={[0, 1.4, 0.6]}
        intensity={1.2}
        color="#c8e6ff"
        distance={2.2}
        decay={2}
      />
      <MascotErrorBoundary fallback={<PrimitiveMascotFallback />}>
        <Suspense fallback={<PrimitiveMascotFallback />}>
          <MascotModelInner modelPath={ASSETS.mascotModel} />
        </Suspense>
      </MascotErrorBoundary>
    </group>
  );
}

useGLTF.preload(ASSETS.mascotModel);
