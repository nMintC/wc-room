import { Box, Sphere } from "../objects/SimpleFurniture.jsx";

function Football({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <Sphere scale={[0.2, 0.2, 0.2]} color="#f8fafc" roughness={0.42} />
      <Box position={[0, 0.08, 0.18]} scale={[0.12, 0.06, 0.025]} color="#111827" />
      <Box position={[0.16, 0.02, -0.04]} rotation={[0, 0.55, 0]} scale={[0.1, 0.05, 0.025]} color="#111827" />
      <Box position={[-0.13, -0.03, 0.08]} rotation={[0, -0.45, 0]} scale={[0.1, 0.05, 0.025]} color="#111827" />
    </group>
  );
}

function Slippers() {
  return (
    <group position={[-1.46, 0.11, 0.3]} rotation={[0, -0.28, 0]}>
      <Box position={[0, 0, -0.14]} scale={[0.42, 0.06, 0.16]} color="#0f766e" />
      <Box position={[0, 0, 0.14]} scale={[0.42, 0.06, 0.16]} color="#0f766e" />
      <Box position={[0.07, 0.04, -0.14]} scale={[0.16, 0.035, 0.18]} color="#99f6e4" />
      <Box position={[0.07, 0.04, 0.14]} scale={[0.16, 0.035, 0.18]} color="#99f6e4" />
    </group>
  );
}

function SnackWrappers() {
  return (
    <group position={[0.6, 0.12, 1.08]}>
      <Box position={[0, 0, 0]} rotation={[0, 0.25, 0]} scale={[0.38, 0.035, 0.18]} color="#ef4444" />
      <Box position={[0.34, 0, -0.2]} rotation={[0, -0.32, 0]} scale={[0.32, 0.035, 0.16]} color="#facc15" />
      <Box position={[-0.28, 0, -0.22]} rotation={[0, 0.7, 0]} scale={[0.22, 0.03, 0.14]} color="#f97316" />
    </group>
  );
}

export default function CenterDetails() {
  return (
    <group>
      <Box position={[0.05, 0.08, 0.55]} scale={[1.85, 0.035, 1.18]} color="#b91c1c" roughness={0.86} />
      <Box position={[0.05, 0.105, 0.55]} scale={[1.5, 0.02, 0.84]} color="#facc15" roughness={0.82} />
      <Box position={[0.05, 0.13, 0.55]} scale={[1.12, 0.02, 0.56]} color="#1d4ed8" roughness={0.84} />
      <Football position={[-0.28, 0.32, 0.35]} />
      <SnackWrappers />
      <Slippers />
    </group>
  );
}
