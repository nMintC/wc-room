export function Box({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  color = "#ffffff",
  emissive = "#000000",
  emissiveIntensity = 0,
  roughness = 0.75,
  metalness = 0,
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={scale} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        roughness={roughness}
        metalness={metalness}
      />
    </mesh>
  );
}

export function Cylinder({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  args = [0.2, 0.2, 1, 16],
  color = "#ffffff",
  emissive = "#000000",
  emissiveIntensity = 0,
  roughness = 0.75,
  metalness = 0,
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <cylinderGeometry args={args} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        roughness={roughness}
        metalness={metalness}
      />
    </mesh>
  );
}

export function Sphere({
  position = [0, 0, 0],
  scale = [1, 1, 1],
  args = [0.5, 16, 12],
  color = "#ffffff",
  roughness = 0.7,
  metalness = 0,
}) {
  return (
    <mesh position={position} scale={scale} castShadow receiveShadow>
      <sphereGeometry args={args} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </mesh>
  );
}

export function FurnitureLegs({
  x = 1,
  z = 1,
  y = 0.45,
  height = 0.9,
  color = "#6b4a32",
}) {
  return (
    <>
      {[-1, 1].flatMap((xSide) =>
        [-1, 1].map((zSide) => (
          <Box
            key={`${xSide}-${zSide}`}
            position={[xSide * x, y, zSide * z]}
            scale={[0.1, height, 0.1]}
            color={color}
          />
        )),
      )}
    </>
  );
}
