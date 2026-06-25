import { Box } from "./SimpleFurniture.jsx";

function DashboardMarks({ z = -0.035 }) {
  return (
    <group position={[0, 0, z]}>
      <Box position={[-0.32, 0.1, 0]} scale={[0.32, 0.06, 0.015]} color="#93c5fd" emissive="#2563eb" emissiveIntensity={0.4} />
      <Box position={[0.18, 0.1, 0]} scale={[0.42, 0.06, 0.015]} color="#facc15" emissive="#ca8a04" emissiveIntensity={0.25} />
      <Box position={[-0.24, -0.08, 0]} scale={[0.5, 0.045, 0.015]} color="#22c55e" emissive="#16a34a" emissiveIntensity={0.35} />
      <Box position={[0.32, -0.08, 0]} scale={[0.22, 0.045, 0.015]} color="#fb7185" emissive="#e11d48" emissiveIntensity={0.2} />
      <Box position={[0, -0.22, 0]} scale={[0.62, 0.035, 0.015]} color="#e5e7eb" emissive="#94a3b8" emissiveIntensity={0.12} />
    </group>
  );
}

function BracketMarks({ z = -0.035 }) {
  return (
    <group position={[0, 0, z]}>
      {[-0.26, 0.26].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <Box position={[0, 0.2, 0]} scale={[0.22, 0.035, 0.015]} color="#f8fafc" emissive="#60a5fa" emissiveIntensity={0.18} />
          <Box position={[0, -0.2, 0]} scale={[0.22, 0.035, 0.015]} color="#f8fafc" emissive="#60a5fa" emissiveIntensity={0.18} />
          <Box position={[0.14, 0, 0]} scale={[0.035, 0.42, 0.015]} color="#f8fafc" emissive="#60a5fa" emissiveIntensity={0.18} />
        </group>
      ))}
      <Box position={[0, 0, 0]} scale={[0.24, 0.04, 0.015]} color="#facc15" emissive="#f59e0b" emissiveIntensity={0.3} />
    </group>
  );
}

export default function Monitor({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  variant = "dashboard",
  scale = 1,
}) {
  const marks = variant === "bracket" ? <BracketMarks /> : <DashboardMarks />;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <Box position={[0, 0.45, 0]} scale={[1.22, 0.76, 0.08]} color="#101827" roughness={0.45} />
      <Box
        position={[0, 0.45, -0.045]}
        scale={[1.02, 0.56, 0.025]}
        color="#102a43"
        emissive="#1d4ed8"
        emissiveIntensity={0.45}
        roughness={0.35}
      />
      {marks}
      <Box position={[0, 0.02, 0]} scale={[0.14, 0.24, 0.08]} color="#29313f" />
      <Box position={[0, -0.11, 0]} scale={[0.52, 0.08, 0.26]} color="#1f2937" />
    </group>
  );
}
