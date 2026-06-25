import Floor from "./Floor.jsx";
import Walls from "./Walls.jsx";
import { ROOM } from "../../config/gameConfig.js";

function Baseboard({ position, scale, rotation = [0, 0, 0] }) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={scale} />
      <meshStandardMaterial color="#bd8d64" roughness={0.78} />
    </mesh>
  );
}

export default function RoomShell() {
  const backZ = -ROOM.depth / 2 + ROOM.wallThickness / 2;
  const leftX = -ROOM.width / 2 + ROOM.wallThickness / 2;

  return (
    <group>
      <Floor />
      <Walls />
      <Baseboard position={[0, 0.18, backZ]} scale={[ROOM.width - 0.1, 0.14, 0.12]} />
      <Baseboard position={[leftX, 0.18, 0]} scale={[0.12, 0.14, ROOM.depth - 0.1]} />
    </group>
  );
}
