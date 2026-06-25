import { Box, Cylinder, Sphere } from "../objects/SimpleFurniture.jsx";

function Football({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <Sphere scale={[0.18, 0.18, 0.18]} color="#f8fafc" roughness={0.42} />
      <Box position={[0, 0.075, 0.16]} scale={[0.1, 0.05, 0.02]} color="#111827" />
      <Box position={[0.14, 0.02, -0.04]} rotation={[0, 0.55, 0]} scale={[0.09, 0.045, 0.02]} color="#111827" />
      <Box position={[-0.12, -0.03, 0.07]} rotation={[0, -0.45, 0]} scale={[0.09, 0.045, 0.02]} color="#111827" />
    </group>
  );
}

function MatSnacks() {
  const snackPieces = [
    [-0.12, -0.04, "#fbbf24"],
    [-0.08, 0.04, "#f59e0b"],
    [-0.04, -0.1, "#fde68a"],
    [-0.02, 0.09, "#d97706"],
    [0.03, -0.03, "#fbbf24"],
    [0.05, 0.07, "#fed7aa"],
    [0.08, -0.09, "#f97316"],
    [0.11, 0.0, "#fde68a"],
    [0.13, 0.08, "#d97706"],
    [-0.13, 0.09, "#fed7aa"],
    [0, -0.14, "#f59e0b"],
    [0.02, 0.14, "#fbbf24"],
  ];

  return (
    <group>
      <Cylinder position={[-0.48, 0.265, 0.52]} args={[0.08, 0.07, 0.2, 16]} color="#f97316" />
      <Cylinder position={[-0.48, 0.377, 0.52]} args={[0.085, 0.085, 0.022, 16]} color="#f8fafc" />
      <Cylinder position={[-0.18, 0.255, 0.74]} args={[0.075, 0.075, 0.18, 16]} color="#22c55e" />
      <Cylinder position={[-0.18, 0.356, 0.74]} args={[0.08, 0.08, 0.02, 16]} color="#e5e7eb" />
      <Cylinder position={[0.26, 0.265, 0.86]} args={[0.07, 0.065, 0.2, 16]} color="#f8fafc" />
      <Cylinder position={[0.26, 0.377, 0.86]} args={[0.075, 0.075, 0.022, 16]} color="#dc2626" />

      <Cylinder position={[0.18, 0.183, 0.62]} args={[0.24, 0.24, 0.035, 28]} color="#f8fafc" roughness={0.7} />
      <Cylinder position={[0.18, 0.203, 0.62]} args={[0.19, 0.19, 0.012, 24]} color="#e5e7eb" roughness={0.75} />
      {snackPieces.map(([x, z, color], index) => (
        <Sphere
          key={`${x}-${z}-${index}`}
          position={[0.18 + x, 0.22, 0.62 + z]}
          scale={[0.035, 0.025, 0.035]}
          color={color}
          roughness={0.7}
        />
      ))}
    </group>
  );
}

function SnackPack() {
  return (
    <group>
      <group position={[0.58, 0.185, 0.5]}>
        <Box rotation={[0, 0.22, 0]} scale={[0.36, 0.04, 0.18]} color="#ef4444" />
        <Box position={[0.02, 0.025, 0]} rotation={[0, 0.22, 0]} scale={[0.17, 0.02, 0.1]} color="#facc15" />
      </group>
      <group position={[0.55, 0.185, 0.86]} rotation={[0, -0.18, 0]}>
        <Box scale={[0.32, 0.04, 0.16]} color="#f97316" />
        <Box position={[0.02, 0.025, 0]} scale={[0.16, 0.02, 0.09]} color="#22c55e" />
      </group>
    </group>
  );
}

function Slippers() {
  return (
    <group position={[-1.32, 0.11, 0.04]} rotation={[0, -0.2, 0]}>
      <Box position={[0, 0, -0.12]} scale={[0.34, 0.05, 0.14]} color="#0f766e" />
      <Box position={[0, 0, 0.12]} scale={[0.34, 0.05, 0.14]} color="#0f766e" />
      <Box position={[0.06, 0.035, -0.12]} scale={[0.13, 0.03, 0.15]} color="#99f6e4" />
      <Box position={[0.06, 0.035, 0.12]} scale={[0.13, 0.03, 0.15]} color="#99f6e4" />
    </group>
  );
}

export default function CenterDetails() {
  return (
    <group>
      <Box position={[0, 0.075, 0.62]} scale={[2.1, 0.035, 1.42]} color="#f7e6b4" roughness={0.86} />
      <Box position={[0, 0.105, 0.62]} scale={[1.84, 0.02, 1.18]} color="#b91c1c" roughness={0.82} />
      <Box position={[0, 0.13, 0.62]} scale={[1.48, 0.02, 0.86]} color="#facc15" roughness={0.84} />
      <Box position={[0, 0.155, 0.62]} scale={[1.16, 0.018, 0.58]} color="#f7e6b4" roughness={0.84} />
      {/* Football sits on the left side of the mat, away from the mascot */}
      <Football position={[-0.52, 0.25, 0.42]} />
      <MatSnacks />
      <SnackPack />
      <Slippers />
    </group>
  );
}
