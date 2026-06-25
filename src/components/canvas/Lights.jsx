export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight
        castShadow
        position={[3, 6, 4]}
        intensity={1.25}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-2.8, 2.7, -2.8]} intensity={1.2} color="#ffd391" />
    </>
  );
}
