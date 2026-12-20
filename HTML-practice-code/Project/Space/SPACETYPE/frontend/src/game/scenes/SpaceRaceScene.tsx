import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars, OrbitControls } from '@react-three/drei';
import { ProceduralSpaceship } from '../spaceships/ProceduralSpaceship';

export interface RacerVisual {
  id: string;
  username: string;
  progress: number; // 0 to 100
  primaryColor: string;
  engineColor: string;
  wpm: number;
}

interface SpaceRaceSceneProps {
  racers: RacerVisual[];
  heroMode?: boolean;
}

export const SpaceRaceScene: React.FC<SpaceRaceSceneProps> = ({ racers, heroMode = false }) => {
  const gates = useMemo(() => Array.from({ length: 12 }, (_, i) => -i * 18), []);

  return (
    <Canvas camera={{ position: heroMode ? [4.5, 2.2, 5.5] : [0, 6, 12], fov: 55 }} className="w-full h-full">
      <color attach="background" args={['#070B18']} />
      <fog attach="fog" args={['#070B18', 35, 160]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[15, 20, 10]} intensity={1.4} color="#38BDF8" />
      <directionalLight position={[-15, -5, -10]} intensity={0.7} color="#A855F7" />

      <Stars radius={120} depth={60} count={3500} factor={4} saturation={0.4} fade speed={heroMode ? 1 : 2.5} />

      {/* Background Planet */}
      <mesh position={[-28, 12, -85]}>
        <sphereGeometry args={[16, 32, 32]} />
        <meshStandardMaterial color="#1E293B" emissive="#8B5CF6" emissiveIntensity={0.22} roughness={0.7} />
      </mesh>

      {/* Racing Track */}
      {!heroMode && (
        <group>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, -90]}>
            <planeGeometry args={[20, 220]} />
            <meshStandardMaterial color="#0F172A" metalness={0.6} roughness={0.4} />
          </mesh>
          {/* Neon Borders */}
          <mesh position={[-10, -1.1, -90]}>
            <boxGeometry args={[0.25, 0.25, 220]} />
            <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.8} />
          </mesh>
          <mesh position={[10, -1.1, -90]}>
            <boxGeometry args={[0.25, 0.25, 220]} />
            <meshStandardMaterial color="#A855F7" emissive="#A855F7" emissiveIntensity={1.8} />
          </mesh>
          {/* Energy Gates */}
          {gates.map((z, idx) => (
            <mesh key={idx} position={[0, 2.5, z]}>
              <torusGeometry args={[9.5, 0.14, 12, 48, Math.PI]} />
              <meshStandardMaterial color={idx % 2 === 0 ? '#38BDF8' : '#8B5CF6'} emissive={idx % 2 === 0 ? '#38BDF8' : '#8B5CF6'} emissiveIntensity={1.6} />
            </mesh>
          ))}
        </group>
      )}

      {/* Spaceships */}
      {racers.map((racer, idx) => {
        const laneSpread = racers.length === 1 ? 0 : (idx - (racers.length - 1) / 2) * 3.4;
        const zPos = heroMode ? 0 : -(racer.progress / 100) * 180;
        return (
          <ProceduralSpaceship
            key={racer.id}
            position={[laneSpread, 0, zPos]}
            primaryColor={racer.primaryColor}
            accentColor={racer.engineColor}
            engineColor={racer.engineColor}
            speedFactor={Math.min(2, racer.wpm / 50)}
            scale={heroMode ? 1.35 : 0.85}
          />
        );
      })}

      {heroMode && <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.9} />}
    </Canvas>
  );
};
