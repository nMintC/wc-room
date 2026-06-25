import Floor from "./Floor.jsx";
import Walls from "./Walls.jsx";

function Baseboard({ position, scale, rotation = [0, 0, 0] }) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={scale} />
      <meshStandardMaterial color="#bd8d64" roughness={0.78} />
    </mesh>
  );
}

export default function RoomShell() {
  return (
    <group>
      <Floor />
      <Walls />
      <Baseboard position={[0, 0.18, -3.91]} scale={[7.9, 0.14, 0.12]} />
      <Baseboard position={[-3.91, 0.18, 0]} scale={[0.12, 0.14, 7.9]} />
    </group>
  );
}
