import { Box } from "../objects/SimpleFurniture.jsx";

function VietnamFlag() {
  return (
    <group position={[-1.05, 2.78, -3.65]}>
      <Box scale={[1.2, 0.72, 0.035]} color="#dc2626" />
      <Box position={[0, 0, 0.025]} scale={[0.42, 0.08, 0.025]} color="#facc15" />
      <Box position={[0, 0, 0.03]} rotation={[0, 0, Math.PI / 2]} scale={[0.42, 0.08, 0.025]} color="#facc15" />
      <Box position={[0, 0, 0.035]} rotation={[0, 0, Math.PI / 4]} scale={[0.34, 0.07, 0.025]} color="#facc15" />
      <Box position={[0, 0, 0.04]} rotation={[0, 0, -Math.PI / 4]} scale={[0.34, 0.07, 0.025]} color="#facc15" />
    </group>
  );
}

function BracketBoard() {
  return (
    <group position={[0.65, 3.05, -3.66]}>
      <Box scale={[1.12, 0.74, 0.04]} color="#f8fafc" roughness={0.62} />
      {[-0.32, 0.32].map((x) => (
        <group key={x} position={[x, 0, 0.03]}>
          <Box position={[0, 0.22, 0]} scale={[0.24, 0.035, 0.02]} color="#2563eb" />
          <Box position={[0, -0.22, 0]} scale={[0.24, 0.035, 0.02]} color="#dc2626" />
          <Box position={[0.15, 0, 0]} scale={[0.035, 0.45, 0.02]} color="#334155" />
        </group>
      ))}
      <Box position={[0, 0, 0.03]} scale={[0.24, 0.04, 0.02]} color="#facc15" />
    </group>
  );
}

function FanBanners() {
  return (
    <group position={[-3.92, 2.82, -0.62]} rotation={[0, Math.PI / 2, 0]}>
      {[-0.42, -0.14, 0.14, 0.42].map((x, index) => (
        <Box
          key={x}
          position={[x, 0, -0.02]}
          rotation={[0, 0, index % 2 === 0 ? 0.08 : -0.08]}
          scale={[0.2, 0.34, 0.025]}
          color={index % 2 === 0 ? "#dc2626" : "#facc15"}
        />
      ))}
      <Box position={[0, 0.22, -0.03]} scale={[1.08, 0.035, 0.025]} color="#7c2d12" />
    </group>
  );
}

function AssetPlaceholders() {
  return (
    <>
      <group position={[2.58, 3.08, -3.65]}>
        <Box scale={[0.82, 0.5, 0.035]} color="#e0f2fe" />
        <Box position={[0, 0, 0.03]} scale={[0.48, 0.18, 0.025]} color="#38bdf8" />
      </group>
      <group position={[3.91, 2.42, 0.78]} rotation={[0, -Math.PI / 2, 0]}>
        <Box scale={[0.72, 0.82, 0.035]} color="#fef3c7" />
        <Box position={[0, 0.18, 0.03]} scale={[0.48, 0.08, 0.025]} color="#f59e0b" />
        <Box position={[0, -0.08, 0.03]} scale={[0.36, 0.28, 0.025]} color="#fb7185" />
      </group>
      <group position={[1.88, 1.25, -3.02]}>
        <Box position={[0, 0.24, 0]} scale={[0.3, 0.48, 0.035]} color="#ddd6fe" />
        <Box position={[0, 0.26, 0.03]} scale={[0.18, 0.28, 0.025]} color="#a78bfa" />
        <Box position={[0, -0.03, 0]} scale={[0.34, 0.06, 0.16]} color="#7c3aed" />
      </group>
    </>
  );
}

export default function WallDecor() {
  return (
    <group>
      <VietnamFlag />
      <BracketBoard />
      <FanBanners />
      <AssetPlaceholders />
    </group>
  );
}
