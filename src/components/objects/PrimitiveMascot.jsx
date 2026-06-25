/**
 * PrimitiveMascot.jsx
 *
 * A cute futuristic round mascot built entirely from primitive R3F geometry.
 * No GLB model. No image billboard. No external assets.
 *
 * Design: round navy body, bright cyan visor panel, white eyes with dark pupils,
 * short legs, and stubby side arms.
 *
 * Coordinate system (local, before parent scale):
 *   Y=0  → floor level
 *   Y≈0.98 → top of mascot
 */

// ── Material colour palette ───────────────────────────────────────────────
const C = {
  body:    "#073b8e",   // deep navy body
  visor:   "#25c7ff",   // bright cyan face/visor
  visorRim:"#0ea5e9",   // rim of visor
  eye:     "#e0f2fe",   // bright white-ish eye
  pupil:   "#0c1a3a",   // near-black pupil
  arm:     "#1d4ed8",   // blue arm
  leg:     "#1e3a8a",   // slightly darker leg
};

// ── Tiny helpers ──────────────────────────────────────────────────────────
function Sphere({ pos = [0,0,0], scale = [1,1,1], color, roughness = 0.7, metalness = 0, emissive, emissiveIntensity = 0 }) {
  return (
    <mesh position={pos} scale={scale} castShadow receiveShadow>
      <sphereGeometry args={[0.5, 20, 14]} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        emissive={emissive ?? color}
        emissiveIntensity={emissive ? emissiveIntensity : 0}
      />
    </mesh>
  );
}

function Cyl({ pos = [0,0,0], rot = [0,0,0], rTop = 0.1, rBot = 0.1, h = 0.2, segs = 12, color, roughness = 0.72, metalness = 0 }) {
  return (
    <mesh position={pos} rotation={rot} castShadow receiveShadow>
      <cylinderGeometry args={[rTop, rBot, h, segs]} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </mesh>
  );
}

function Cube({ pos = [0,0,0], rot = [0,0,0], scale = [1,1,1], color, roughness = 0.7, metalness = 0 }) {
  return (
    <mesh position={pos} rotation={rot} scale={scale} castShadow receiveShadow>
      <boxGeometry args={[1,1,1]} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </mesh>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────

/** Two short legs that sit flush with the floor (bottom edge at Y=0 local) */
function Legs() {
  const legH = 0.22;
  const legR = 0.072;
  const legY = legH / 2;

  return (
    <>
      <Cyl pos={[-0.13, legY, 0.03]} rot={[0.06, 0, 0.06]}  rTop={legR * 0.85} rBot={legR} h={legH} color={C.leg} />
      <Cyl pos={[0.13,  legY, 0.03]} rot={[0.06, 0, -0.06]} rTop={legR * 0.85} rBot={legR} h={legH} color={C.leg} />
      {/* Small foot pads */}
      <Cube pos={[-0.13, 0.028, 0.03]} scale={[0.13, 0.045, 0.16]} color={C.leg} />
      <Cube pos={[0.13,  0.028, 0.03]} scale={[0.13, 0.045, 0.16]} color={C.leg} />
    </>
  );
}

/** Main round body — one squashed sphere, nothing else so no box corners poke out */
function Body() {
  return (
    <Sphere
      pos={[0, 0.60, 0]}
      scale={[0.72, 0.76, 0.70]}
      color={C.body}
      roughness={0.68}
      emissive={C.body}
      emissiveIntensity={0.06}
    />
  );
}

/** Bright cyan visor panel on the front face */
function Visor() {
  return (
    <>
      {/* Visor rim */}
      <Sphere
        pos={[0, 0.62, 0.305]}
        scale={[0.52, 0.40, 0.07]}
        color={C.visorRim}
        roughness={0.5}
        emissive={C.visorRim}
        emissiveIntensity={0.15}
      />
      {/* Visor fill — bright cyan */}
      <Sphere
        pos={[0, 0.62, 0.33]}
        scale={[0.44, 0.33, 0.06]}
        color={C.visor}
        roughness={0.42}
        emissive={C.visor}
        emissiveIntensity={0.22}
      />
    </>
  );
}

/** Two small white eyes with dark pupils */
function Eyes() {
  const eyeY = 0.67;
  const eyeZ = 0.35;

  return (
    <>
      <Sphere pos={[-0.13, eyeY, eyeZ]}        scale={[0.08, 0.10, 0.04]} color={C.eye}   roughness={0.5} />
      <Sphere pos={[-0.13, eyeY, eyeZ + 0.02]} scale={[0.045, 0.055, 0.03]} color={C.pupil} roughness={0.6} />
      <Sphere pos={[0.13,  eyeY, eyeZ]}        scale={[0.08, 0.10, 0.04]} color={C.eye}   roughness={0.5} />
      <Sphere pos={[0.13,  eyeY, eyeZ + 0.02]} scale={[0.045, 0.055, 0.03]} color={C.pupil} roughness={0.6} />
    </>
  );
}

/** Two stubby arms on the sides, angled slightly downward */
function Arms() {
  const armLen = 0.28;
  const armR   = 0.055;

  return (
    <>
      <Cyl pos={[-0.385, 0.60, 0.04]} rot={[0.1, 0, 1.15]}  rTop={armR * 0.7} rBot={armR} h={armLen} color={C.arm} />
      <Cyl pos={[0.385,  0.60, 0.04]} rot={[0.1, 0, -1.15]} rTop={armR * 0.7} rBot={armR} h={armLen} color={C.arm} />
    </>
  );
}

// ── Main export ───────────────────────────────────────────────────────────

export default function PrimitiveMascot({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale    = 1,
}) {
  return (
    <group position={position} rotation={rotation} scale={[scale, scale, scale]}>
      {/* Soft local fill light — kept dim so it doesn't flood the room */}
      <pointLight
        position={[0, 1.1, 0.6]}
        intensity={0.28}
        color="#9fd7ff"
        distance={1.8}
        decay={2}
      />

      <Legs />
      <Body />
      <Visor />
      <Eyes />
      <Arms />
    </group>
  );
}
