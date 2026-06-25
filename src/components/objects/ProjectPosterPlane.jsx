import { ASSETS } from "../../config/assetConfig.js";
import ImagePlane from "./ImagePlane.jsx";
import { Box } from "./SimpleFurniture.jsx";

function PosterFallback() {
  return (
    <>
      <Box position={[0, 0.08, 0.015]} scale={[0.22, 0.055, 0.018]} color="#38bdf8" />
      <Box position={[-0.09, -0.08, 0.015]} scale={[0.12, 0.12, 0.018]} color="#facc15" />
      <Box position={[0.1, -0.08, 0.015]} scale={[0.14, 0.1, 0.018]} color="#fb7185" />
    </>
  );
}

export default function ProjectPosterPlane({ position = [2.44, 1.19, -2.94], size = [0.5, 0.56] }) {
  return (
    <group position={position}>
      <Box scale={[size[0] + 0.12, size[1] + 0.12, 0.035]} color="#111827" roughness={0.6} />
      <ImagePlane
        src={ASSETS.projectPoster}
        position={[0, 0, 0.055]}
        size={size}
        fallbackColor="#f8fafc"
        fallbackChildren={<PosterFallback />}
      />
    </group>
  );
}
