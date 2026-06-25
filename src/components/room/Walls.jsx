import { ROOM } from "../../config/gameConfig.js";

export default function Walls() {
  return (
    <group>
      <mesh position={[0, ROOM.height / 2, -4]} receiveShadow>
        <boxGeometry args={[ROOM.width, ROOM.height, ROOM.wallThickness]} />
        <meshStandardMaterial color="#f1d7b9" roughness={0.82} />
      </mesh>
      <mesh position={[-4, ROOM.height / 2, 0]} receiveShadow>
        <boxGeometry args={[ROOM.wallThickness, ROOM.height, ROOM.depth]} />
        <meshStandardMaterial color="#eacaa6" roughness={0.86} />
      </mesh>
    </group>
  );
}
