import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, MeshTransmissionMaterial, Environment, Float, Sparkles, ContactShadows } from "@react-three/drei";

function Gem({ position = [0, 0, 0], hue = 0 }: { position?: [number, number, number]; hue?: number }) {
  const color = useMemo(() => `hsl(${hue} 70% 60%)`, [hue]);
  return (
    <mesh position={position as any} rotation={[0.5, 0.8, 0]}>
      <icosahedronGeometry args={[0.85, 1]} />
      {/* Glass / diamond-like transmission */}
      <MeshTransmissionMaterial
        transmission={1}
        thickness={0.6}
        roughness={0.05}
        ior={2.15}
        chromaticAberration={0.015}
        anisotropicBlur={0.12}
        samples={8}
        resolution={1024}
        distortion={0.1}
        distortionScale={0.2}
        color={color}
      />
    </mesh>
  );
}

function SpinningGems() {
  return (
    <group>
      <Float floatIntensity={0.5} rotationIntensity={0.4} speed={1.2}>
        <Gem position={[0, 0.2, 0]} hue={200} />
      </Float>
      <Float floatIntensity={0.6} rotationIntensity={0.5} speed={1.4}>
        <Gem position={[2, 0.2, -1]} hue={180} />
      </Float>
      <Float floatIntensity={0.55} rotationIntensity={0.45} speed={1.25}>
        <Gem position={[-2, -0.4, 1]} hue={20} />
      </Float>
      <Float floatIntensity={0.5} rotationIntensity={0.35} speed={1.3}>
        <Gem position={[1.2, -0.6, 2]} hue={40} />
      </Float>
      <Float floatIntensity={0.6} rotationIntensity={0.4} speed={1.35}>
        <Gem position={[-1.5, 0.8, -2]} hue={320} />
      </Float>
    </group>
  );
}

const Gallery3D = () => {
  return (
    <section id="gallery" className="relative mt-16 rounded-2xl bg-[image:var(--gradient-subtle)] p-0">
      <div className="glass-card relative overflow-hidden rounded-2xl">
        <div className="h-[520px] w-full">
          <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
            <color attach="background" args={["#f7f5f1"]} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1.1} />
            <directionalLight position={[-5, -3, -2]} intensity={0.6} />
            <Suspense fallback={null}>
              <SpinningGems />
            </Suspense>
            <Sparkles count={80} scale={[10, 5, 5]} size={2} speed={0.4} />
            <Environment preset="studio" />
            <ContactShadows position={[0, -1.1, 0]} opacity={0.35} scale={12} blur={2.5} far={5} />
            <OrbitControls enableDamping enablePan={false} autoRotate autoRotateSpeed={0.3} maxDistance={12} minDistance={3} />
          </Canvas>
        </div>
      </div>
    </section>
  );
};

export default Gallery3D;
