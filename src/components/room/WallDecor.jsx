import { Text } from "@react-three/drei";
import ProjectLogoPlane from "../objects/ProjectLogoPlane.jsx";
import { Box } from "../objects/SimpleFurniture.jsx";

function VietnamFlag() {
  return (
    <group position={[1.55, 2.54, -2.94]}>
      <Box scale={[0.78, 0.48, 0.03]} color="#dc2626" />
      <Text position={[0, -0.015, 0.035]} fontSize={0.31} color="#facc15" anchorX="center" anchorY="middle">
        {"\u2605"}
      </Text>
    </group>
  );
}

function JerseyFrame({ position, baseColor, accentColor, number, numberColor = "#111827", striped = false }) {
  return (
    <group position={position}>
      <Box scale={[0.7, 0.68, 0.035]} color="#111827" roughness={0.6} />
      <Box position={[0, 0, 0.028]} scale={[0.58, 0.56, 0.025]} color="#f8fafc" roughness={0.68} />
      <Box position={[0, -0.035, 0.055]} scale={[0.4, 0.44, 0.02]} color={baseColor} roughness={0.65} />
      {striped && (
        <>
          <Box position={[-0.12, -0.035, 0.072]} scale={[0.075, 0.4, 0.014]} color={accentColor} />
          <Box position={[0.12, -0.035, 0.072]} scale={[0.075, 0.4, 0.014]} color={accentColor} />
        </>
      )}
      {!striped && (
        <Box position={[-0.15, -0.035, 0.072]} scale={[0.09, 0.4, 0.014]} color={accentColor} />
      )}
      <Box position={[0, 0.19, 0.074]} scale={[0.18, 0.045, 0.014]} color={accentColor} />
      <Box position={[0, -0.255, 0.074]} scale={[0.4, 0.035, 0.014]} color={accentColor} />
      <Text position={[0, -0.045, 0.09]} fontSize={0.23} color={numberColor} anchorX="center" anchorY="middle">
        {number}
      </Text>
    </group>
  );
}

function TubeLight() {
  return (
    <group position={[-1.05, 2.92, -2.94]}>
      <Box position={[0, 0, -0.01]} scale={[1.28, 0.1, 0.035]} color="#7c4a24" roughness={0.72} />
      <Box
        position={[0, 0, 0.025]}
        scale={[1.08, 0.055, 0.035]}
        color="#fff7ed"
        emissive="#fed7aa"
        emissiveIntensity={1.2}
        roughness={0.35}
      />
      <pointLight position={[0, -0.08, 0.35]} intensity={0.55} color="#fed7aa" distance={2.8} />
    </group>
  );
}

function LeftWallDoorAndCalendar() {
  return (
    <group>
      <group position={[-3.14, 1.1, -1.7]} rotation={[0, Math.PI / 2, 0]}>
        <Box scale={[0.82, 2.0, 0.04]} color="#0f766e" roughness={0.75} />
        <Box position={[0, 0, 0.04]} scale={[0.58, 1.72, 0.035]} color="#14532d" roughness={0.72} />
        <Box position={[0.22, 0, 0.08]} scale={[0.045, 1.42, 0.03]} color="#334155" />
        <Box position={[-0.18, 0.02, 0.08]} scale={[0.045, 1.42, 0.03]} color="#334155" />
        <Box position={[0.16, 0.08, 0.1]} scale={[0.065, 0.065, 0.035]} color="#facc15" metalness={0.25} />
      </group>
      <group position={[-3.14, 2.08, 0.5]} rotation={[0, Math.PI / 2, 0]}>
        <Box scale={[0.66, 0.82, 0.035]} color="#f8fafc" />
        <Box position={[0, 0.29, 0.03]} scale={[0.66, 0.16, 0.02]} color="#dc2626" />
        <Box position={[0, 0.43, 0.04]} scale={[0.18, 0.035, 0.018]} color="#7c2d12" />
        {[-0.2, -0.07, 0.06, 0.19].map((x) =>
          [-0.02, -0.15, -0.28].map((y) => (
            <Box key={`${x}-${y}`} position={[x, y, 0.04]} scale={[0.07, 0.055, 0.014]} color="#cbd5e1" />
          )),
        )}
      </group>
    </group>
  );
}

export default function WallDecor() {
  return (
    <group>
      <VietnamFlag />
      <ProjectLogoPlane />
      <JerseyFrame
        position={[2.44, 1.96, -2.94]}
        baseColor="#f8fafc"
        accentColor="#38bdf8"
        number="10"
        striped
      />
      <JerseyFrame
        position={[2.44, 1.19, -2.94]}
        baseColor="#dc2626"
        accentColor="#16a34a"
        number="7"
        numberColor="#facc15"
      />
      <TubeLight />
      <LeftWallDoorAndCalendar />
    </group>
  );
}
