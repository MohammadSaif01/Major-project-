import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Yeh function har frame par 3D object ko ghumata hai
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1, 100, 100]} scale={1.5}>
      {/* Yeh material isko liquid aur glowing effect deta hai */}
      <MeshDistortMaterial
        color="#8A2BE2" // Electric Violet color
        attach="material"
        distort={0.4} // Shape ko kitna distort karna hai
        speed={2} // Animation ki speed
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
}

export default function AICore3D() {
  return (
    <div className="h-64 w-full md:h-80 rounded-3xl overflow-hidden relative bg-gradient-to-br from-white to-slate-100 dark:from-obsidian dark:to-[#05070a] border border-slate-200 dark:border-slate-800 shadow-xl group cursor-grab active:cursor-grabbing">
      {/* 3D Canvas */}
      <Canvas camera={{ position: [0, 0, 4] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 2]} intensity={2} />
        <AnimatedShape />
        {/* OrbitControls se user isko mouse se ghuma sakta hai */}
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
      </Canvas>
      
      {/* Chota sa UI text overlay */}
      <div className="absolute bottom-4 left-4 pointer-events-none">
        <span className="text-xs font-mono text-royal-indigo dark:text-cyber-cyan font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          SYSTEM_CORE_ACTIVE
        </span>
      </div>
    </div>
  );
}