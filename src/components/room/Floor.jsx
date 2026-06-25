import { ROOM } from "../../config/gameConfig.js";

function TileLines() {
  const lines = [];
  const xStart = Math.ceil(-ROOM.width / 2);
  const xEnd = Math.floor(ROOM.width / 2);
  const zStart = Math.ceil(-ROOM.depth / 2);
  const zEnd = Math.floor(ROOM.depth / 2);

  for (let i = xStart; i <= xEnd; i += 1) {
    lines.push(
      <mesh key={`x-${i}`} position={[i, 0.071, 0]} receiveShadow>
        <boxGeometry args={[0.018, 0.01, ROOM.depth]} />
        <meshStandardMaterial color="#d8c0a2" roughness={0.85} />
      </mesh>,
    );
  }

  for (let i = zStart; i <= zEnd; i += 1) {
    lines.push(
      <mesh key={`z-${i}`} position={[0, 0.072, i]} receiveShadow>
        <boxGeometry args={[ROOM.width, 0.01, 0.018]} />
        <meshStandardMaterial color="#d8c0a2" roughness={0.85} />
      </mesh>,
    );
  }

  return lines;
}

export default function Floor() {
  return (
    <group>
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[ROOM.width, 0.12, ROOM.depth]} />
        <meshStandardMaterial color="#ead6ba" roughness={0.9} />
      </mesh>
      <TileLines />
    </group>
  );
}
