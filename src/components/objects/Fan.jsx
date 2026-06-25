import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Box, Cylinder, Sphere } from "./SimpleFurniture.jsx";

function CageRing({ position = [0, 0, 0], radius = 0.48, tube = 0.018, color = "#93c5fd" }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <torusGeometry args={[radius, tube, 8, 36]} />
      <meshStandardMaterial color={color} roughness={0.58} metalness={0.15} />
    </mesh>
  );
}

function FanHead() {
  const bladesRef = useRef();

  useFrame((_, delta) => {
    if (bladesRef.current) {
      bladesRef.current.rotation.z += delta * 3.2;
    }
  });

  return (
    <group>
      <CageRing position={[0, 0, 0.06]} radius={0.5} tube={0.018} color="#60a5fa" />
      <CageRing position={[0, 0, -0.06]} radius={0.48} tube={0.014} color="#bfdbfe" />
      <CageRing position={[0, 0, 0.02]} radius={0.25} tube={0.011} color="#bfdbfe" />

      {Array.from({ length: 16 }).map((_, index) => {
        const angle = (index / 16) * Math.PI * 2;
        return (
          <Box
            key={`outer-${index}`}
            position={[Math.cos(angle) * 0.38, Math.sin(angle) * 0.38, 0]}
            rotation={[0, 0, angle]}
            scale={[0.24, 0.014, 0.014]}
            color="#bfdbfe"
          />
        );
      })}
      {[0, Math.PI / 4, Math.PI / 2, (Math.PI * 3) / 4].map((angle) => (
        <Box
          key={`spoke-${angle}`}
          position={[0, 0, 0.035]}
          rotation={[0, 0, angle]}
          scale={[0.92, 0.018, 0.018]}
          color="#93c5fd"
        />
      ))}
      <group ref={bladesRef} position={[0, 0, 0.075]}>
        {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((angle, index) => (
          <Box
            key={`blade-${angle}`}
            position={[Math.cos(angle) * 0.16, Math.sin(angle) * 0.16, 0]}
            rotation={[0, 0, angle + 0.22]}
            scale={[index % 2 === 0 ? 0.38 : 0.34, 0.095, 0.028]}
            color={index === 0 ? "#3b82f6" : "#dbeafe"}
          />
        ))}
      </group>
      <Sphere position={[0, 0, 0.11]} scale={[0.17, 0.17, 0.08]} color="#e0f2fe" />
      <Cylinder position={[0, -0.46, -0.03]} args={[0.06, 0.08, 0.18, 12]} color="#64748b" />
    </group>
  );
}

export default function Fan({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} rotation={rotation} scale={[scale, scale, scale]}>
      <Cylinder position={[0, 0.08, -0.18]} args={[0.46, 0.54, 0.16, 24]} color="#64748b" metalness={0.2} />
      <Cylinder position={[0, 0.78, -0.18]} args={[0.045, 0.06, 1.38, 14]} color="#94a3b8" metalness={0.25} />
      <Cylinder position={[0, 1.43, -0.18]} args={[0.12, 0.1, 0.16, 16]} color="#64748b" />
      <Box position={[0, 1.55, -0.04]} scale={[0.12, 0.1, 0.32]} color="#64748b" />
      <Sphere position={[0, 1.56, 0.08]} scale={[0.15, 0.15, 0.15]} color="#64748b" />
      <group position={[0, 1.76, 0.1]} rotation={[0.14, 0, 0]}>
        <FanHead />
      </group>
    </group>
  );
}
