import Monitor from "../objects/Monitor.jsx";
import { Box, Cylinder } from "../objects/SimpleFurniture.jsx";

function Chair() {
  return (
    <group position={[1.78, 0, 0.05]}>
      <Box position={[0, 0.46, 0]} scale={[0.78, 0.18, 0.72]} color="#334155" />
      <Box position={[-0.36, 0.93, 0]} scale={[0.16, 0.86, 0.78]} color="#475569" />
      <Box position={[0.34, 0.5, -0.43]} scale={[0.08, 0.12, 0.22]} color="#1f2937" />
      <Box position={[0.34, 0.5, 0.43]} scale={[0.08, 0.12, 0.22]} color="#1f2937" />
      {[-0.26, 0.26].map((x) =>
        [-0.22, 0.22].map((z) => (
          <Box key={`${x}-${z}`} position={[x, 0.23, z]} scale={[0.08, 0.46, 0.08]} color="#1f2937" />
        )),
      )}
    </group>
  );
}

function DeskLamp() {
  return (
    <group position={[3.42, 0.92, 0.92]} rotation={[0, -0.55, 0]}>
      <Cylinder position={[0, 0.04, 0]} args={[0.16, 0.18, 0.08, 16]} color="#475569" />
      <Cylinder position={[0, 0.32, 0]} rotation={[0.42, 0, 0.18]} args={[0.025, 0.03, 0.62, 10]} color="#64748b" />
      <Cylinder position={[-0.12, 0.63, -0.02]} rotation={[Math.PI / 2, 0, 0]} args={[0.14, 0.22, 0.18, 16]} color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.25} />
      <pointLight position={[-0.18, 0.58, -0.02]} intensity={0.75} color="#fed7aa" distance={2.2} />
    </group>
  );
}

function CableLines() {
  return (
    <group>
      <Box position={[2.94, 0.88, 0.08]} scale={[0.46, 0.025, 0.025]} color="#111827" />
      <Box position={[3.24, 0.74, -0.38]} rotation={[0, -0.38, 0]} scale={[0.68, 0.025, 0.025]} color="#111827" />
      <Box position={[3.46, 0.36, -0.62]} scale={[0.025, 0.55, 0.025]} color="#111827" />
    </group>
  );
}

export default function DeskArea() {
  return (
    <group>
      <Box position={[3.08, 0.78, 0.04]} scale={[1.68, 0.16, 2.34]} color="#9a673c" roughness={0.8} />
      {[
        [2.34, -0.92],
        [3.78, -0.92],
        [2.34, 1],
        [3.78, 1],
      ].map(([x, z]) => (
        <Box key={`${x}-${z}`} position={[x, 0.39, z]} scale={[0.11, 0.78, 0.11]} color="#5b3a24" />
      ))}

      <Monitor position={[3.08, 0.9, 0.02]} rotation={[0, Math.PI / 2, 0]} variant="dashboard" scale={0.78} />
      <Box position={[2.48, 0.89, 0.02]} scale={[0.7, 0.05, 0.42]} color="#111827" />
      {[-0.16, -0.04, 0.08, 0.2].map((z) => (
        <Box key={z} position={[2.45, 0.935, z]} scale={[0.5, 0.018, 0.035]} color="#475569" />
      ))}
      <Cylinder position={[2.42, 0.9, 0.56]} rotation={[0, 0, Math.PI / 2]} args={[0.095, 0.075, 0.18, 16]} color="#e5e7eb" />

      <Box position={[3.56, 0.44, -0.78]} scale={[0.42, 0.88, 0.76]} color="#1f2937" roughness={0.52} />
      <Box position={[3.33, 0.58, -0.78]} scale={[0.035, 0.42, 0.34]} color="#ddd6fe" />
      <Box position={[3.31, 0.58, -0.78]} scale={[0.025, 0.2, 0.18]} color="#a78bfa" />
      <Box position={[3.31, 0.86, -0.96]} scale={[0.025, 0.16, 0.2]} color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.4} />
      <Box position={[3.31, 0.26, -0.56]} scale={[0.03, 0.18, 0.22]} color="#f8fafc" />

      <DeskLamp />
      <CableLines />
      <Chair />

      <Box position={[2.62, 0.875, -0.66]} scale={[0.46, 0.018, 0.3]} color="#f8fafc" />
    </group>
  );
}
