'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Create particles for ocean ambiance
function OceanParticles({ count = 200 }) {
  const mesh = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      
      // Ocean colors: blues and teals
      const colorChoice = Math.random();
      if (colorChoice < 0.5) {
        // Seafoam
        colors[i * 3] = 0.18;
        colors[i * 3 + 1] = 0.83;
        colors[i * 3 + 2] = 0.75;
      } else {
        // Ocean blue
        colors[i * 3] = 0.12;
        colors[i * 3 + 1] = 0.23;
        colors[i * 3 + 2] = 0.37;
      }
    }
    
    return { positions, colors };
  }, [count]);
  
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.05;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });
  
  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[particles.colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Floating fish-like shapes
function FloatingShape({ position, scale, delay }: { position: [number, number, number]; scale: number; delay: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + delay) * 0.5;
      mesh.current.position.x = position[0] + Math.cos(state.clock.elapsedTime * 0.5 + delay) * 0.3;
      mesh.current.rotation.z = Math.sin(state.clock.elapsedTime + delay) * 0.1;
    }
  });
  
  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <sphereGeometry args={[0.3, 8, 8]} />
      <meshStandardMaterial
        color="#2DD4BF"
        transparent
        opacity={0.4}
        roughness={0.3}
        metalness={0.5}
      />
    </mesh>
  );
}

// Globe representing export destinations
function Globe() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });
  
  return (
    <group>
      <Sphere ref={meshRef} args={[2, 64, 64]}>
        <meshStandardMaterial
          color="#1E3A5F"
          transparent
          opacity={0.3}
          wireframe
        />
      </Sphere>
      <Sphere args={[1.98, 64, 64]}>
        <meshStandardMaterial
          color="#2DD4BF"
          transparent
          opacity={0.1}
        />
      </Sphere>
    </group>
  );
}

// Main scene for hero section
function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#2DD4BF" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#1E3A5F" />
      
      <OceanParticles count={300} />
      
      {/* Floating shapes */}
      <FloatingShape position={[-3, 2, -2]} scale={1} delay={0} />
      <FloatingShape position={[3, -1, -3]} scale={0.7} delay={1} />
      <FloatingShape position={[-2, -2, -1]} scale={0.5} delay={2} />
      <FloatingShape position={[4, 1, -4]} scale={0.8} delay={3} />
      <FloatingShape position={[-4, 0, -2]} scale={0.6} delay={4} />
    </>
  );
}

// Export scene with globe
function ExportScene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#2DD4BF" />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={1} />
      
      <Globe />
      <OceanParticles count={150} />
      
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

// Canvas wrapper components
export function HeroCanvas() {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        <HeroScene />
      </Canvas>
    </div>
  );
}

export function GlobeCanvas() {
  return (
    <div className="w-full h-[400px] md:h-[500px]">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <ExportScene />
      </Canvas>
    </div>
  );
}

export default function Scene() {
  return <HeroCanvas />;
}
