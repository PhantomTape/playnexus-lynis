import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ShieldRings() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });
  
  return (
    <group ref={groupRef}>
      {Array.from({ length: 3 }).map((_, i) => (
        <mesh key={i} position={[0, 0, -i * 2]}>
          <ringGeometry args={[2 + i * 0.5, 2.5 + i * 0.5, 64]} />
          <meshBasicMaterial 
            color={i === 0 ? "#0096ff" : i === 1 ? "#64c8ff" : "#00c8ff"} 
            transparent 
            opacity={0.2 - i * 0.05}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

export const FortressBackground: React.FC = () => {
  const [particles, setParticles] = React.useState<Array<{ id: number; left: number; top: number; delay: number }>>([]);
  const [trails, setTrails] = React.useState<Array<{ id: number; left: number; delay: number }>>([]);
  
  React.useEffect(() => {
    const newParticles: Array<{ id: number; left: number; top: number; delay: number }> = [];
    for (let i = 0; i < 12; i++) {
      newParticles.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 15
      });
    }
    setParticles(newParticles);
    
    const newTrails: Array<{ id: number; left: number; delay: number }> = [];
    for (let i = 0; i < 5; i++) {
      newTrails.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 4
      });
    }
    setTrails(newTrails);
  }, []);
  
  return (
    <div className="fortress-bg">
      <div className="defense-ring"></div>
      <div className="defense-ring"></div>
      <div className="defense-ring"></div>
      <div className="security-grid"></div>
      <div className="security-scanlines"></div>
      
      {/* Shield Particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="shield-particle"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${12 + Math.random() * 8}s`
          }}
        />
      ))}
      
      {/* Audit Trail Lines */}
      {trails.map((trail) => (
        <div
          key={trail.id}
          className="audit-trail"
          style={{
            left: `${trail.left}%`,
            animationDelay: `${trail.delay}s`,
            animationDuration: `${3 + Math.random() * 2}s`
          }}
        />
      ))}
      
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.6} color="#0096ff" />
        <pointLight position={[-10, -10, 10]} intensity={0.4} color="#64c8ff" />
        <ShieldRings />
      </Canvas>
    </div>
  );
};

