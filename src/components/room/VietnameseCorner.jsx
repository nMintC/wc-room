import Fan from "../objects/Fan.jsx";
import PrimitiveMascot from "../objects/PrimitiveMascot.jsx";
import PlasticStool from "../objects/PlasticStool.jsx";
import { Box } from "../objects/SimpleFurniture.jsx";

function RightSideStool() {
  const color = "#16a34a";

  return (
    <group position={[1.72, 0, 0.05]} rotation={[0, -0.24, 0]}>
      <Box position={[0, 0.48, 0]} scale={[0.62, 0.13, 0.52]} color={color} roughness={0.62} />
      <Box position={[0, 0.56, 0]} scale={[0.3, 0.025, 0.18]} color="#14532d" roughness={0.66} />
      {[
        [-0.22, 0.18],
        [0.22, 0.18],
        [-0.22, -0.18],
        [0.22, -0.18],
      ].map(([x, z]) => (
        <Box key={`${x}-${z}`} position={[x, 0.24, z]} scale={[0.09, 0.48, 0.09]} color={color} roughness={0.66} />
      ))}
      <Box position={[0, 0.28, 0.22]} scale={[0.5, 0.08, 0.055]} color="#15803d" />
      <Box position={[0, 0.28, -0.22]} scale={[0.5, 0.08, 0.055]} color="#15803d" />
      <Box position={[0.27, 0.28, 0]} scale={[0.055, 0.08, 0.4]} color="#15803d" />
      <Box position={[-0.27, 0.28, 0]} scale={[0.055, 0.08, 0.4]} color="#15803d" />
    </group>
  );
}

export default function VietnameseCorner() {
  return (
    <group>
      <PlasticStool position={[-1.5, 0, 1.02]} color="#15803d" />
      <Fan position={[-2.48, 0, -0.18]} rotation={[0, 0.98, 0]} scale={0.88} />
      <RightSideStool />

      {/*
        PrimitiveMascot – the only mascot in the scene.
        No GLB, no image billboard, no old placeholder.
        Placed beside the right stool, facing the room/camera.
        Y=0 → feet sit on the floor.
      */}
      <PrimitiveMascot
        position={[1.22, 0, 0.72]}
        rotation={[0, -0.35, 0]}
        scale={0.45}
      />
    </group>
  );
}
