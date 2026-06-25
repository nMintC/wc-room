import { ASSETS } from "../../config/assetConfig.js";
import ImagePlane from "../objects/ImagePlane.jsx";
import { Box, Cylinder, Sphere } from "../objects/SimpleFurniture.jsx";

function PitchLines({ position = [0, 0, 0.02] }) {
  return (
    <group position={position}>
      <Box scale={[1.06, 0.022, 0.012]} color="#ecfccb" emissive="#bbf7d0" emissiveIntensity={0.2} />
      <Box position={[0, 0.18, 0]} scale={[1.06, 0.022, 0.012]} color="#ecfccb" emissive="#bbf7d0" emissiveIntensity={0.2} />
      <Box position={[0, -0.18, 0]} scale={[1.06, 0.022, 0.012]} color="#ecfccb" emissive="#bbf7d0" emissiveIntensity={0.2} />
      <Box scale={[0.022, 0.48, 0.012]} color="#ecfccb" emissive="#bbf7d0" emissiveIntensity={0.2} />
      <Cylinder position={[0, 0, 0.006]} rotation={[Math.PI / 2, 0, 0]} args={[0.15, 0.15, 0.012, 28]} color="#ecfccb" emissive="#bbf7d0" emissiveIntensity={0.18} />
    </group>
  );
}

function WindowWithCurtains() {
  return (
    <group position={[-1.62, 2.12, -2.94]}>
      <Box scale={[1.12, 0.9, 0.032]} color="#155e58" emissive="#115e59" emissiveIntensity={0.07} />
      <Box position={[0, 0.49, 0.04]} scale={[1.28, 0.06, 0.06]} color="#7c4a24" />
      <Box position={[0, -0.48, 0.04]} scale={[1.16, 0.06, 0.06]} color="#475569" />
      <Box position={[-0.59, 0, 0.04]} scale={[0.06, 0.95, 0.06]} color="#475569" />
      <Box position={[0.59, 0, 0.04]} scale={[0.06, 0.95, 0.06]} color="#475569" />
      {[-0.28, 0, 0.28].map((x) => (
        <Box key={x} position={[x, 0, 0.05]} scale={[0.035, 0.8, 0.05]} color="#334155" />
      ))}
      <Box position={[-0.72, -0.02, 0.08]} rotation={[0, 0, -0.08]} scale={[0.25, 0.96, 0.04]} color="#fef3c7" roughness={0.9} />
      <Box position={[0.72, -0.02, 0.08]} rotation={[0, 0, 0.08]} scale={[0.25, 0.96, 0.04]} color="#fef3c7" roughness={0.9} />
    </group>
  );
}

function CabinetPanels() {
  return (
    <group position={[0.45, 0.43, -2.435]}>
      {[-0.98, -0.33, 0.33, 0.98].map((x, index) => (
        <group key={x} position={[x, 0, 0.03]}>
          <Box scale={[0.5, 0.44, 0.03]} color={index % 2 === 0 ? "#7c3f18" : "#8b4a1f"} />
          <Cylinder position={[0, 0, 0.028]} rotation={[Math.PI / 2, 0, 0]} args={[0.03, 0.03, 0.02, 12]} color="#facc15" metalness={0.25} />
        </group>
      ))}
    </group>
  );
}

function Trophy() {
  return (
    <group position={[1.08, 0.86, -2.63]}>
      <Cylinder position={[0, 0.025, 0]} args={[0.15, 0.18, 0.05, 20]} color="#92400e" roughness={0.45} />
      <Cylinder position={[0, 0.095, 0]} args={[0.055, 0.075, 0.12, 16]} color="#facc15" metalness={0.35} roughness={0.3} />
      <Cylinder position={[0, 0.2, 0]} args={[0.17, 0.1, 0.2, 24]} color="#fbbf24" metalness={0.35} roughness={0.28} />
      <mesh position={[-0.17, 0.2, 0.01]} rotation={[0, Math.PI / 2, 0]} scale={[0.38, 0.28, 0.16]} castShadow receiveShadow>
        <torusGeometry args={[0.18, 0.025, 8, 18]} />
        <meshStandardMaterial color="#facc15" metalness={0.35} roughness={0.3} />
      </mesh>
      <mesh position={[0.17, 0.2, 0.01]} rotation={[0, Math.PI / 2, 0]} scale={[0.38, 0.28, 0.16]} castShadow receiveShadow>
        <torusGeometry args={[0.18, 0.025, 8, 18]} />
        <meshStandardMaterial color="#facc15" metalness={0.35} roughness={0.3} />
      </mesh>
      <Sphere position={[0, 0.32, 0]} scale={[0.07, 0.055, 0.07]} color="#fde68a" metalness={0.2} roughness={0.35} />
    </group>
  );
}

function CabinetObjects() {
  return (
    <group>
      <Cylinder position={[-0.82, 0.975, -2.63]} args={[0.09, 0.075, 0.22, 16]} color="#f97316" />
      <Cylinder position={[-0.82, 1.095, -2.63]} args={[0.095, 0.095, 0.025, 16]} color="#f8fafc" />
      <Cylinder position={[-0.43, 1.0, -2.63]} args={[0.06, 0.06, 0.28, 14]} color="#f8fafc" />
      <Cylinder position={[-0.43, 1.15, -2.63]} args={[0.055, 0.055, 0.04, 14]} color="#dc2626" />
      <Cylinder position={[-0.2, 1.0, -2.63]} args={[0.06, 0.06, 0.28, 14]} color="#22c55e" />
      <Cylinder position={[-0.2, 1.15, -2.63]} args={[0.055, 0.055, 0.04, 14]} color="#ef4444" />
      <Box position={[0.08, 0.95, -2.62]} scale={[0.28, 0.18, 0.16]} color="#ef4444" />
      <Box position={[0.08, 1.05, -2.61]} scale={[0.22, 0.035, 0.13]} color="#facc15" />
      <Box position={[0.48, 0.895, -2.62]} scale={[0.62, 0.07, 0.16]} color="#dc2626" />
      <Box position={[0.48, 0.955, -2.615]} scale={[0.62, 0.03, 0.17]} color="#facc15" />
      <Trophy />
    </group>
  );
}

function TV() {
  return (
    <group>
      <Box position={[0.45, 1.74, -2.95]} scale={[1.5, 0.88, 0.07]} color="#111827" roughness={0.48} />
      <ImagePlane
        src={ASSETS.tvScreen}
        position={[0.45, 1.74, -2.9]}
        size={[1.26, 0.62]}
        fallbackColor="#15803d"
        fallbackChildren={<PitchLines />}
      />
      <Box position={[0.45, 1.04, -2.64]} scale={[0.16, 0.36, 0.1]} color="#1f2937" />
      <Box position={[0.45, 0.89, -2.64]} scale={[0.58, 0.06, 0.2]} color="#111827" />
    </group>
  );
}

export default function TVArea() {
  return (
    <group>
      <pointLight position={[0.45, 1.74, -2.35]} intensity={0.7} color="#86efac" distance={2.6} />
      <WindowWithCurtains />

      <Box position={[0.45, 0.43, -2.68]} scale={[2.8, 0.72, 0.5]} color="#8b451c" roughness={0.82} />
      <Box position={[0.45, 0.82, -2.58]} scale={[2.9, 0.08, 0.56]} color="#a15c28" roughness={0.78} />
      <CabinetPanels />
      <CabinetObjects />
      <TV />
    </group>
  );
}
