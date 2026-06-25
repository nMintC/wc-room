import { Box, Cylinder } from "../objects/SimpleFurniture.jsx";

function PitchLines() {
  return (
    <group position={[0.55, 1.92, -3.67]}>
      <Box scale={[1.18, 0.025, 0.012]} color="#d9f99d" emissive="#bbf7d0" emissiveIntensity={0.25} />
      <Box position={[0, 0.2, 0]} scale={[1.18, 0.025, 0.012]} color="#d9f99d" emissive="#bbf7d0" emissiveIntensity={0.25} />
      <Box position={[0, -0.2, 0]} scale={[1.18, 0.025, 0.012]} color="#d9f99d" emissive="#bbf7d0" emissiveIntensity={0.25} />
      <Box position={[0, 0, 0]} scale={[0.025, 0.5, 0.012]} color="#d9f99d" emissive="#bbf7d0" emissiveIntensity={0.25} />
      <Cylinder position={[0, 0, 0.006]} rotation={[Math.PI / 2, 0, 0]} args={[0.16, 0.16, 0.012, 28]} color="#d9f99d" emissive="#bbf7d0" emissiveIntensity={0.2} />
    </group>
  );
}

function SnackCluster() {
  return (
    <group position={[1.42, 0.88, -3.2]}>
      <Box position={[0, 0.14, 0]} scale={[0.22, 0.28, 0.18]} color="#ef4444" />
      <Box position={[0.28, 0.12, 0.05]} scale={[0.2, 0.24, 0.16]} color="#facc15" />
      <Cylinder position={[-0.28, 0.16, 0.02]} args={[0.09, 0.075, 0.32, 16]} color="#f8fafc" />
      <Cylinder position={[-0.28, 0.34, 0.02]} args={[0.095, 0.095, 0.035, 16]} color="#7c2d12" />
    </group>
  );
}

export default function TVArea() {
  return (
    <group>
      <pointLight position={[0.55, 1.9, -3.15]} intensity={0.85} color="#86efac" distance={3.2} />

      <Box position={[0.55, 0.48, -3.32]} scale={[2.65, 0.72, 0.58]} color="#8b5e34" roughness={0.82} />
      <Box position={[-0.2, 0.88, -3.03]} scale={[0.08, 0.08, 0.08]} color="#fcd34d" metalness={0.25} />
      <Box position={[1.3, 0.88, -3.03]} scale={[0.08, 0.08, 0.08]} color="#fcd34d" metalness={0.25} />
      <Box position={[0.55, 0.82, -2.98]} scale={[1.1, 0.07, 0.08]} color="#6b4226" />
      <Cylinder position={[-0.36, 0.91, -3.16]} args={[0.18, 0.22, 0.055, 18]} color="#fbbf24" roughness={0.48} metalness={0.2} />

      <Box position={[0.55, 1.92, -3.72]} scale={[1.75, 1.02, 0.12]} color="#111827" roughness={0.48} />
      <Box
        position={[0.55, 1.92, -3.65]}
        scale={[1.45, 0.72, 0.035]}
        color="#15803d"
        emissive="#16a34a"
        emissiveIntensity={0.42}
        roughness={0.4}
      />
      <PitchLines />

      <Box position={[0.55, 1.2, -3.02]} scale={[1.3, 0.12, 0.12]} color="#dc2626" />
      <Box position={[0.55, 1.29, -3.015]} scale={[1.3, 0.05, 0.13]} color="#facc15" />
      <Box position={[-0.08, 1.22, -3]} scale={[0.14, 0.18, 0.14]} color="#facc15" />
      <Box position={[1.18, 1.22, -3]} scale={[0.14, 0.18, 0.14]} color="#facc15" />

      <SnackCluster />
    </group>
  );
}
