'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Swimming Fish component
function Fish({ 
  position, 
  scale = 1, 
  speed = 1, 
  color = '#2DD4BF',
  delay = 0 
}: { 
  position: [number, number, number]; 
  scale?: number; 
  speed?: number;
  color?: string;
  delay?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime * speed + delay;
      
      // Swimming motion - horizontal wave
      groupRef.current.position.x = position[0] + Math.sin(time * 0.5) * 2;
      groupRef.current.position.y = position[1] + Math.sin(time * 0.7) * 0.5;
      groupRef.current.position.z = position[2] + Math.cos(time * 0.3) * 1;
      
      // Fish tilts as it swims
      groupRef.current.rotation.z = Math.sin(time * 2) * 0.1;
      groupRef.current.rotation.y = Math.sin(time * 0.5) * 0.3;
    }
    
    // Tail wagging
    if (tailRef.current) {
      tailRef.current.rotation.y = Math.sin(state.clock.elapsedTime * speed * 8 + delay) * 0.4;
    }
  });
  
  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Fish Body */}
      <mesh>
        <sphereGeometry args={[0.3, 16, 12]} />
        <meshStandardMaterial 
          color={color} 
          transparent 
          opacity={0.7}
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>
      
      {/* Fish Head */}
      <mesh position={[0.25, 0, 0]}>
        <sphereGeometry args={[0.15, 12, 10]} />
        <meshStandardMaterial 
          color={color} 
          transparent 
          opacity={0.8}
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>
      
      {/* Fish Eye */}
      <mesh position={[0.32, 0.05, 0.08]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#0A1628" />
      </mesh>
      
      {/* Fish Tail */}
      <group ref={tailRef} position={[-0.35, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <coneGeometry args={[0.2, 0.3, 4]} />
          <meshStandardMaterial 
            color={color} 
            transparent 
            opacity={0.6}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
      
      {/* Dorsal Fin */}
      <mesh position={[0, 0.25, 0]} rotation={[0, 0, -0.2]}>
        <coneGeometry args={[0.08, 0.2, 4]} />
        <meshStandardMaterial 
          color={color} 
          transparent 
          opacity={0.6}
        />
      </mesh>
    </group>
  );
}

// Crab component
function Crab({ 
  position, 
  scale = 1, 
  delay = 0 
}: { 
  position: [number, number, number]; 
  scale?: number; 
  delay?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const leftClawRef = useRef<THREE.Group>(null);
  const rightClawRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime + delay;
      
      // Sideways scuttling motion
      groupRef.current.position.x = position[0] + Math.sin(time * 0.8) * 1.5;
      groupRef.current.position.y = position[1] + Math.abs(Math.sin(time * 2)) * 0.1;
      groupRef.current.position.z = position[2] + Math.cos(time * 0.4) * 0.5;
      
      // Slight rotation as it moves
      groupRef.current.rotation.y = Math.sin(time * 0.8) * 0.2;
    }
    
    // Claw snapping animation
    if (leftClawRef.current) {
      leftClawRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 3 + delay) * 0.3 + 0.5;
    }
    if (rightClawRef.current) {
      rightClawRef.current.rotation.z = -Math.sin(state.clock.elapsedTime * 3 + delay + 1) * 0.3 - 0.5;
    }
  });
  
  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Crab Body */}
      <mesh>
        <sphereGeometry args={[0.25, 16, 12]} />
        <meshStandardMaterial 
          color="#FB7185" 
          transparent 
          opacity={0.8}
          roughness={0.4}
          metalness={0.3}
        />
      </mesh>
      
      {/* Shell top */}
      <mesh position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.22, 12, 8]} />
        <meshStandardMaterial 
          color="#E11D48" 
          transparent 
          opacity={0.7}
          roughness={0.5}
        />
      </mesh>
      
      {/* Eyes */}
      <mesh position={[0.12, 0.2, 0.1]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#0A1628" />
      </mesh>
      <mesh position={[-0.12, 0.2, 0.1]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#0A1628" />
      </mesh>
      
      {/* Left Claw */}
      <group ref={leftClawRef} position={[0.35, 0, 0.1]}>
        <mesh>
          <boxGeometry args={[0.15, 0.08, 0.06]} />
          <meshStandardMaterial color="#FB7185" />
        </mesh>
        <mesh position={[0.1, 0.03, 0]}>
          <boxGeometry args={[0.1, 0.04, 0.05]} />
          <meshStandardMaterial color="#E11D48" />
        </mesh>
      </group>
      
      {/* Right Claw */}
      <group ref={rightClawRef} position={[-0.35, 0, 0.1]}>
        <mesh>
          <boxGeometry args={[0.15, 0.08, 0.06]} />
          <meshStandardMaterial color="#FB7185" />
        </mesh>
        <mesh position={[-0.1, 0.03, 0]}>
          <boxGeometry args={[0.1, 0.04, 0.05]} />
          <meshStandardMaterial color="#E11D48" />
        </mesh>
      </group>
      
      {/* Legs */}
      {[-1, 1].map((side) => (
        [0.15, 0, -0.15].map((zOffset, i) => (
          <mesh 
            key={`leg-${side}-${i}`}
            position={[side * 0.25, -0.1, zOffset]}
            rotation={[0, 0, side * 0.5]}
          >
            <cylinderGeometry args={[0.02, 0.015, 0.2, 8]} />
            <meshStandardMaterial color="#FB7185" />
          </mesh>
        ))
      ))}
    </group>
  );
}

// Bubbles
function Bubbles({ count = 50 }) {
  const mesh = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      speeds[i] = Math.random() * 0.5 + 0.5;
    }
    
    return { positions, speeds };
  }, [count]);
  
  useFrame((state) => {
    if (mesh.current) {
      const positions = mesh.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < count; i++) {
        // Move bubbles up
        positions[i * 3 + 1] += particles.speeds[i] * 0.02;
        
        // Reset bubble to bottom when it reaches top
        if (positions[i * 3 + 1] > 10) {
          positions[i * 3 + 1] = -10;
          positions[i * 3] = (Math.random() - 0.5) * 20;
        }
        
        // Slight horizontal wobble
        positions[i * 3] += Math.sin(state.clock.elapsedTime + i) * 0.002;
      }
      
      mesh.current.geometry.attributes.position.needsUpdate = true;
    }
  });
  
  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles.positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#2DD4BF"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

// Ocean floor particles
function OceanFloor() {
  const mesh = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(100 * 3);
    
    for (let i = 0; i < 100; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 25;
      positions[i * 3 + 1] = -5 + Math.random() * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    
    return positions;
  }, []);
  
  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#FBBF24"
        transparent
        opacity={0.3}
        sizeAttenuation
      />
    </points>
  );
}

// Main Products Scene
function ProductsScene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#2DD4BF" />
      <pointLight position={[-10, -5, -10]} intensity={0.5} color="#1E3A5F" />
      <pointLight position={[0, -10, 5]} intensity={0.3} color="#FB7185" />
      
      {/* Swimming Fish */}
      <Fish position={[-4, 2, -3]} scale={1.2} speed={1} color="#2DD4BF" delay={0} />
      <Fish position={[3, 1, -4]} scale={0.8} speed={1.2} color="#38BDF8" delay={1} />
      <Fish position={[-2, -1, -2]} scale={1} speed={0.9} color="#2DD4BF" delay={2} />
      <Fish position={[5, 0, -5]} scale={0.6} speed={1.4} color="#5EEAD4" delay={3} />
      <Fish position={[-5, 3, -4]} scale={0.9} speed={1.1} color="#38BDF8" delay={4} />
      <Fish position={[2, -2, -3]} scale={0.7} speed={1.3} color="#2DD4BF" delay={5} />
      
      {/* Crabs */}
      <Crab position={[-3, -3, -2]} scale={1} delay={0} />
      <Crab position={[4, -3.5, -3]} scale={0.8} delay={2} />
      <Crab position={[0, -4, -4]} scale={1.1} delay={4} />
      
      {/* Environment */}
      <Bubbles count={80} />
      <OceanFloor />
    </>
  );
}

// Canvas wrapper for products page
export function ProductsCanvas() {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        <ProductsScene />
      </Canvas>
    </div>
  );
}

export default ProductsCanvas;
