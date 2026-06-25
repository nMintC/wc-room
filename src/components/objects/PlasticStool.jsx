import { Cylinder } from "./SimpleFurniture.jsx";

export default function PlasticStool({ position = [0, 0, 0], color = "#2563eb" }) {
  return (
    <group position={position}>
      <Cylinder position={[0, 0.48, 0]} args={[0.42, 0.34, 0.18, 20]} color={color} roughness={0.65} />
      {[
        [-0.26, 0.24],
        [0.26, 0.24],
        [-0.24, -0.24],
        [0.24, -0.24],
      ].map(([x, z]) => (
        <Cylinder
          key={`${x}-${z}`}
          position={[x, 0.24, z]}
          rotation={[0.12, 0, 0.08 * Math.sign(x)]}
          args={[0.045, 0.06, 0.48, 10]}
          color={color}
        />
      ))}
      <Cylinder position={[0, 0.28, 0]} args={[0.29, 0.29, 0.035, 20]} color="#1d4ed8" />
    </group>
  );
}
