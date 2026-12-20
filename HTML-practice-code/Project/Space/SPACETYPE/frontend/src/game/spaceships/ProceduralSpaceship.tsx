import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ProceduralSpaceshipProps {
  primaryColor?: string;
  accentColor?: string;
  engineColor?: string;
  position?: [number, number, number];
  speedFactor?: number;
  scale?: number;
}

export const ProceduralSpaceship: React.FC<ProceduralSpaceshipProps> = ({
  primaryColor = '#38BDF8',
  accentColor = '#00E5FF',
  engineColor = '#00E5FF',
  position = [0, 0, 0],
  speedFactor = 1,
  scale = 1,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const flameRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 2.5) * 0.08;
      groupRef.current.rotation.z = Math.sin(t * 1.4) * 0.04;
    }
    if (flameRef.current) {
      const pulse = 0.85 + Math.sin(t * 28) * 0.2;
      flameRef.current.scale.set(1, pulse * (1 + speedFactor * 0.8), 1);
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Main Fuselage */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <coneGeometry args={[0.45, 2.6, 6]} />
        <meshStandardMaterial color={primaryColor} metalness={0.75} roughness={0.25} />
      </mesh>
      {/* Cockpit Canopy */}
      <mesh position={[0, 0.22, -0.15]}>
        <sphereGeometry args={[0.24, 16, 16]} />
        <meshStandardMaterial color="#0F172A" emissive={accentColor} emissiveIntensity={0.4} metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Left Wing */}
      <mesh position={[-0.95, -0.05, 0.45]} rotation={[0, 0.35, -0.12]}>
        <boxGeometry args={[1.5, 0.08, 0.85]} />
        <meshStandardMaterial color={primaryColor} metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Right Wing */}
      <mesh position={[0.95, -0.05, 0.45]} rotation={[0, -0.35, 0.12]}>
        <boxGeometry args={[1.5, 0.08, 0.85]} />
        <meshStandardMaterial color={primaryColor} metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Wingtip Neon Strips */}
      <mesh position={[-1.65, -0.1, 0.55]}>
        <boxGeometry args={[0.08, 0.06, 0.7]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={2} />
      </mesh>
      <mesh position={[1.65, -0.1, 0.55]}>
        <boxGeometry args={[0.08, 0.06, 0.7]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={2} />
      </mesh>
      {/* Engine Nozzle */}
      <mesh position={[0, 0, 1.3]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.36, 0.3, 12]} />
        <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Animated Engine Flame */}
      <mesh ref={flameRef} position={[0, 0, 2.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.24, 1.2, 12]} />
        <meshBasicMaterial color={engineColor} transparent opacity={0.85} />
      </mesh>
      <pointLight position={[0, 0, 2]} color={engineColor} intensity={3 + speedFactor * 2} distance={8} />
    </group>
  );
};
