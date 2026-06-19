import { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, useGLTF, Html, useProgress } from '@react-three/drei';
import * as THREE from 'three';

interface SceneProps {
  progress: number;
}

// ⏳ Loading Fallback
function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div style={{ color: '#fff', fontSize: '18px', fontFamily: 'sans-serif', textAlign: 'center', background: 'rgba(0,0,0,0.5)', padding: '10px', borderRadius: '5px' }}>
        {progress.toFixed(0)}% Loading Environment...
      </div>
    </Html>
  );
}

// 🌟 SMART WINDOW GLOW (With Custom Sizes)
function WindowGlow({ position, rotation = [0, 0, 0], size = [0.3, 0.4], progress }: { position: [number, number, number], rotation?: [number, number, number], size?: [number, number], progress: number }) {
  const lightRef = useRef<THREE.PointLight>(null);
  return (
    <group position={position} rotation={rotation}>
      {/* Khidki ka Glowing Glass */}
      <mesh>
        <planeGeometry args={size} />
        <meshBasicMaterial color="#ffb703" transparent opacity={progress > 0.55 ? 0.9 : 0} side={THREE.DoubleSide} />
      </mesh>
      {/* Khidki ke andar ki Light */}
      <pointLight ref={lightRef} color="#fb8500" distance={8} decay={2} intensity={progress > 0.55 ? 10 : 0} />
    </group>
  );
}

function MovingEnvironment({ progress }: SceneProps) {
  // Load All Models
  const { scene: home } = useGLTF('/models/home.glb');
  const { scene: mountain } = useGLTF('/models/mountain.glb');
  const { scene: tree } = useGLTF('/models/tree.glb');
  const { scene: tree2 } = useGLTF('/models/tree2.glb');
  const { scene: grass2 } = useGLTF('/models/grass2.glb');

  const sunGroupRef = useRef<THREE.Group>(null);
  const moonGroupRef = useRef<THREE.Group>(null);
  
  const skyColor = new THREE.Color('#87CEEB').lerp(new THREE.Color('#030712'), progress);

  const grassPositions = [
    { x: 3, z: 2, scale: 0.6, rot: 0.5 },
    { x: -4, z: 4, scale: 0.8, rot: 1.2 },
    { x: 5, z: -2, scale: 0.5, rot: 2.1 },
    { x: -5, z: -3, scale: 0.7, rot: 3.0 },
    { x: 2, z: 6, scale: 0.6, rot: 0.8 },
  ];

  useEffect(() => {
    const enableShadows = (model: any, cast: boolean) => {
      if (!model) return;
      model.traverse((child: any) => {
        if (child.isMesh) {
          child.castShadow = cast;
          child.receiveShadow = true;
        }
      });
    };
    
    enableShadows(home, true);
    enableShadows(mountain, true);
    enableShadows(tree, true);
    enableShadows(tree2, true); 
    enableShadows(grass2, false); 
  }, [home, mountain, tree, tree2, grass2]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (state.scene.fog) state.scene.fog.color.copy(skyColor);

    // Zoom-in & Smooth Glide Settings
    const radius = 18 - (progress * 8); 
    const camAngle = (Math.PI / 3.5) - (progress * Math.PI / 1.75);
    const breatheY = Math.sin(time * 1.5) * 0.1; 
    const targetY = 4 - (progress * 3.9) + breatheY;

    const targetCamPos = new THREE.Vector3(
      Math.sin(camAngle) * radius,
      targetY,
      Math.cos(camAngle) * radius
    );
    state.camera.position.lerp(targetCamPos, 0.05); 
    state.camera.lookAt(0, -0.2, 0);

    if (sunGroupRef.current && moonGroupRef.current) {
      const targetSunPos = new THREE.Vector3(20, 15 - (progress * 25), -15);
      const targetMoonPos = new THREE.Vector3(-20, -5 + (progress * 25), -15);
      
      sunGroupRef.current.position.lerp(targetSunPos, 0.05);
      moonGroupRef.current.position.lerp(targetMoonPos, 0.05);
    }
  });

  return (
    <>
      <ambientLight intensity={0.4 + (1 - progress) * 0.4} color={skyColor} />

      {/* Sun */}
      <group ref={sunGroupRef}>
        <mesh><sphereGeometry args={[2.5, 64, 64]} /><meshBasicMaterial color="#FFF1CC" fog={false} /></mesh>
        <directionalLight castShadow color="#FFF8D6" intensity={Math.max(0, (1 - progress * 1.5) * 2.5)} shadow-mapSize={[512, 512]} shadow-bias={-0.0001} />
      </group>

      {/* Moon */}
      <group ref={moonGroupRef}>
        <mesh><sphereGeometry args={[1.8, 64, 64]} /><meshStandardMaterial color="#E2E8F0" emissive="#3B82F6" emissiveIntensity={0.6} /></mesh>
        <directionalLight castShadow color="#8BB0FF" intensity={Math.max(0, (progress - 0.4) * 2.0)} shadow-mapSize={[512, 512]} shadow-bias={-0.0001} />
      </group>

      {/* Mountains */}
      <primitive object={mountain.clone()} position={[-15, -2, -20]} scale={3} />
      <primitive object={mountain.clone()} position={[15, -2, -25]} scale={4} rotation={[0, Math.PI / 4, 0]} />

      {/* 🌲 TREE 1 CLUSTER FIXED (Brought down to attach with ground plane) */}
      <group position={[0, -2, 0]}>
        <primitive object={tree.clone()} position={[-8, 0, -10]} scale={3.5} />
        <primitive object={tree.clone()} position={[8, 0, -10]} scale={4.5} rotation={[0, 1, 0]} />
      </group>

      {/* 🌲 TREE 2 CLUSTER FIXED (Y-axis grounded to 0 inside the offset group) */}
      <group position={[0, -2, 0]}>
        <primitive object={tree2.clone()} position={[-12, 0, -2]} scale={0.5} rotation={[0, Math.PI / 4, 0]} />
        <primitive object={tree2.clone()} position={[-16, 0, -8]} scale={0.7} rotation={[0, 1, 0]} />
        <primitive object={tree2.clone()} position={[-20, 0, -15]} scale={0.9} rotation={[0, -0.5, 0]} />
      </group>

      {/* Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[150, 150]} />
        <meshStandardMaterial color={progress > 0.5 ? '#041810' : '#14532d'} roughness={1} />
      </mesh>

      {/* Grass patches */}
      <group position={[0, -2, 0]}>
        {grass2 && grassPositions.map((g, index) => (
          <primitive key={`grass2-patch-${index}`} object={grass2.clone()} position={[g.x, 0, g.z]} scale={g.scale} rotation={[0, g.rot, 0]} />
        ))}
      </group>

      {/* 🏠 HOUSE & WINDOW LIGHTS */}
      <group position={[0, -2, 0]} rotation={[0, Math.PI, 0]}>
        <primitive object={home.clone()} scale={2.8} />
        
        <WindowGlow position={[-0.8, 0.7, 1.45]} size={[0.3, 0.4]} progress={progress} />
        <WindowGlow position={[0.8, 0.7, 1.45]} size={[0.3, 0.4]} progress={progress} />  
        <WindowGlow position={[-0.2, 2.5, -0.4]} size={[0.6, 0.6]} progress={progress} />
        <WindowGlow position={[0.1, 1.2, -0.38]} size={[0.3, 0.3]} progress={progress} />
        <WindowGlow position={[0, 1.3, 1.45]} size={[0.5, 0.5]} progress={progress} />      
        <WindowGlow position={[-1.45, 0.8, 0]} rotation={[0, -Math.PI / 2, 0]} size={[0.4, 0.5]} progress={progress} />
        <WindowGlow position={[1.45, 0.8, 0]} rotation={[0, Math.PI / 2, 0]} size={[0.4, 0.5]} progress={progress} />
        <WindowGlow position={[-0.8, 1.1, -0.425]} rotation={[0, Math.PI, 0]} size={[0.4, 0.5]} progress={progress} />
      </group>
    </>
  );
}

export default function CinematicLandscape3D({ progress }: SceneProps) {
  useGLTF.preload('/models/home.glb');
  useGLTF.preload('/models/mountain.glb');
  useGLTF.preload('/models/tree.glb');
  useGLTF.preload('/models/tree2.glb');
  useGLTF.preload('/models/grass2.glb');

  return (
    <div className="fixed inset-0 w-full h-full -z-10 transition-colors duration-1000 bg-[#87CEEB] dark:bg-[#030712]">
      <Canvas shadows camera={{ position: [0, 3, 16], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true }}>
        <fog attach="fog" args={['#87CEEB', 15, 45]} />
        <Suspense fallback={<Loader />}>
          <MovingEnvironment progress={progress} />
          {progress > 0.4 && (
            <Stars radius={100} depth={50} count={600} factor={4} saturation={0.5} fade speed={1} />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}