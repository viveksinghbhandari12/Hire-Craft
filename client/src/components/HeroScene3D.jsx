import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, MeshDistortMaterial, Stars, Environment } from '@react-three/drei';

function AnimatedShape() {
  const meshRef = useRef(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * 0.15;
    meshRef.current.rotation.y = t * 0.22;
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={meshRef} castShadow>
        <torusKnotGeometry args={[1.1, 0.32, 128, 32]} />
        <MeshDistortMaterial
          color="#818cf8"
          metalness={0.85}
          roughness={0.18}
          distort={0.35}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 6, 4]} intensity={1.2} castShadow />
      <pointLight position={[-4, -2, 4]} intensity={0.8} color="#38bdf8" />
      <Stars radius={80} depth={40} count={3500} factor={3} saturation={0} fade speed={0.4} />
      <AnimatedShape />
      <Environment preset="city" />
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={3.2}
        maxDistance={8}
        autoRotate
        autoRotateSpeed={0.6}
        dampingFactor={0.05}
        enableDamping
      />
    </>
  );
}

export default function HeroScene3D() {
  return (
    <div className="w-full h-[280px] sm:h-[360px] md:h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-b from-indigo-950/40 to-transparent shadow-inner">
      <Canvas
        shadows
        camera={{ position: [0, 0.2, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>
      <p className="sr-only">Interactive 3D hero graphic. Drag to orbit, scroll to zoom.</p>
    </div>
  );
}
