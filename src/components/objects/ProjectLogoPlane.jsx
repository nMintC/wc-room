import { ASSETS } from "../../config/assetConfig.js";
import ImagePlane from "./ImagePlane.jsx";
import { Box } from "./SimpleFurniture.jsx";

function LogoFallback() {
  return (
    <>
      <Box position={[-0.1, 0.02, 0.015]} scale={[0.16, 0.11, 0.018]} color="#0f766e" />
      <Box position={[0.08, -0.02, 0.015]} scale={[0.18, 0.06, 0.018]} color="#facc15" />
      <Box position={[0.14, 0.07, 0.015]} scale={[0.08, 0.045, 0.018]} color="#2563eb" />
    </>
  );
}

export default function ProjectLogoPlane({ position = [2.44, 2.58, -2.94] }) {
  return (
    <group position={position}>
      <Box scale={[0.62, 0.38, 0.035]} color="#8b5e34" roughness={0.7} />
      <ImagePlane
        src={ASSETS.projectLogo}
        position={[0, 0, 0.055]}
        size={[0.5, 0.28]}
        fallbackColor="#f1f5f9"
        fallbackChildren={<LogoFallback />}
      />
    </group>
  );
}
