import Fan from "../objects/Fan.jsx";
import PlasticStool from "../objects/PlasticStool.jsx";
import { Box, Cylinder, Sphere } from "../objects/SimpleFurniture.jsx";

function WindowBars() {
  return (
    <group position={[-2.5, 2.35, -3.66]}>
      <Box scale={[1.18, 0.82, 0.05]} color="#93c5fd" emissive="#1d4ed8" emissiveIntensity={0.08} />
      <Box position={[0, 0.45, 0.035]} scale={[1.32, 0.08, 0.08]} color="#64748b" />
      <Box position={[0, -0.45, 0.035]} scale={[1.32, 0.08, 0.08]} color="#64748b" />
      <Box position={[-0.66, 0, 0.035]} scale={[0.08, 0.98, 0.08]} color="#64748b" />
      <Box position={[0.66, 0, 0.035]} scale={[0.08, 0.98, 0.08]} color="#64748b" />
      {[-0.32, 0, 0.32].map((x) => (
        <Box key={x} position={[x, 0, 0.045]} scale={[0.045, 0.86, 0.07]} color="#475569" />
      ))}
    </group>
  );
}

function Helmet() {
  return (
    <group position={[-1.45, 0.23, 1.35]} rotation={[0, 0.45, 0]}>
      <Sphere scale={[0.32, 0.22, 0.28]} color="#ef4444" roughness={0.45} />
      <Box position={[0.12, -0.02, -0.22]} scale={[0.34, 0.06, 0.12]} color="#111827" />
      <Box position={[0.18, 0.02, 0.2]} scale={[0.2, 0.08, 0.08]} color="#f8fafc" />
    </group>
  );
}

function Cup() {
  return (
    <group position={[-2.02, 0.68, 0.78]}>
      <Cylinder args={[0.11, 0.09, 0.28, 16]} color="#f97316" />
      <Cylinder position={[0, 0.15, 0]} args={[0.115, 0.115, 0.025, 16]} color="#f8fafc" />
      <Cylinder position={[0, 0.2, 0]} args={[0.05, 0.05, 0.12, 12]} color="#94a3b8" />
    </group>
  );
}

function WallCalendar() {
  return (
    <group position={[-3.92, 2.1, 0.12]} rotation={[0, Math.PI / 2, 0]}>
      <Box scale={[0.55, 0.72, 0.035]} color="#f8fafc" />
      <Box position={[0, 0.24, -0.02]} scale={[0.55, 0.16, 0.02]} color="#dc2626" />
      {[-0.16, 0, 0.16].map((x) =>
        [-0.12, -0.26].map((y) => (
          <Box key={`${x}-${y}`} position={[x, y, -0.025]} scale={[0.08, 0.055, 0.018]} color="#cbd5e1" />
        )),
      )}
    </group>
  );
}

export default function VietnameseCorner() {
  return (
    <group>
      <Box position={[-2.72, 0.2, -0.42]} rotation={[0, 0.08, 0]} scale={[1.9, 0.26, 1.42]} color="#84cc16" roughness={0.88} />
      <Box position={[-3.28, 0.42, -0.98]} rotation={[0, 0.08, 0]} scale={[0.74, 0.18, 0.5]} color="#f8fafc" roughness={0.76} />
      <Box position={[-2.28, 0.4, -0.08]} rotation={[0, 0.08, 0]} scale={[0.82, 0.08, 0.68]} color="#fde68a" roughness={0.8} />

      <PlasticStool position={[-2.02, 0, 0.75]} color="#0ea5e9" />
      <Cup />
      <Fan position={[-3.16, 0, 0.78]} rotation={[0, 0.72, 0]} />
      <WindowBars />
      <WallCalendar />
      <Helmet />

      <Box position={[-1.55, 0.18, 0.9]} scale={[0.4, 0.12, 0.32]} color="#fde68a" />
      <Box position={[-1.55, 0.34, 0.9]} scale={[0.32, 0.22, 0.26]} color="#ef4444" />
    </group>
  );
}
