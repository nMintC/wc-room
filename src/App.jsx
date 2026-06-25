import { Canvas } from "@react-three/fiber";
import Experience from "./components/canvas/Experience.jsx";

export default function App() {
  return (
    <main className="app-shell">
      <Canvas shadows gl={{ antialias: true }}>
        <Experience />
      </Canvas>
    </main>
  );
}
