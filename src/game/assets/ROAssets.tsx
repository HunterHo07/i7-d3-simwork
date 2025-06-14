'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Cylinder, Sphere, Cone, Torus } from '@react-three/drei';
import * as THREE from 'three';

// RO-Style Character Model
export const ROCharacter: React.FC<{ 
  position: [number, number, number];
  color?: string;
  isPlayer?: boolean;
}> = ({ position, color = '#00d4ff', isPlayer = false }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current && isPlayer) {
      // Gentle floating animation for player
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 3) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Body - RO style cylindrical body */}
      <Cylinder args={[0.25, 0.3, 1.2]} position={[0, 0.6, 0]}>
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.7}
        />
      </Cylinder>
      
      {/* Head - Slightly larger sphere */}
      <Sphere args={[0.3]} position={[0, 1.4, 0]}>
        <meshStandardMaterial 
          color="#ffdbac" 
          roughness={0.8}
          metalness={0.1}
        />
      </Sphere>
      
      {/* Hair/Hat */}
      <Cylinder args={[0.32, 0.28, 0.2]} position={[0, 1.6, 0]}>
        <meshStandardMaterial 
          color="#8B4513" 
          roughness={0.9}
        />
      </Cylinder>
      
      {/* Arms */}
      <Cylinder args={[0.08, 0.08, 0.8]} position={[-0.4, 0.8, 0]} rotation={[0, 0, Math.PI / 6]}>
        <meshStandardMaterial color="#ffdbac" roughness={0.8} />
      </Cylinder>
      <Cylinder args={[0.08, 0.08, 0.8]} position={[0.4, 0.8, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <meshStandardMaterial color="#ffdbac" roughness={0.8} />
      </Cylinder>
      
      {/* Legs */}
      <Cylinder args={[0.1, 0.1, 0.6]} position={[-0.15, 0.3, 0]}>
        <meshStandardMaterial color="#4169E1" roughness={0.7} />
      </Cylinder>
      <Cylinder args={[0.1, 0.1, 0.6]} position={[0.15, 0.3, 0]}>
        <meshStandardMaterial color="#4169E1" roughness={0.7} />
      </Cylinder>
      
      {/* Feet */}
      <Box args={[0.15, 0.08, 0.25]} position={[-0.15, 0.04, 0.05]}>
        <meshStandardMaterial color="#8B4513" roughness={0.9} />
      </Box>
      <Box args={[0.15, 0.08, 0.25]} position={[0.15, 0.04, 0.05]}>
        <meshStandardMaterial color="#8B4513" roughness={0.9} />
      </Box>
      
      {/* Weapon/Tool (for non-player characters) */}
      {!isPlayer && (
        <Box args={[0.05, 0.8, 0.05]} position={[-0.6, 1.2, 0]} rotation={[0, 0, Math.PI / 4]}>
          <meshStandardMaterial 
            color="#C0C0C0" 
            metalness={0.9}
            roughness={0.1}
            emissive="#C0C0C0"
            emissiveIntensity={0.1}
          />
        </Box>
      )}
      
      {/* Glow effect for player */}
      {isPlayer && (
        <pointLight 
          position={[0, 1, 0]} 
          color={color} 
          intensity={0.8} 
          distance={4} 
        />
      )}
    </group>
  );
};

// RO-Style Workstation/Building
export const ROWorkstation: React.FC<{
  position: [number, number, number];
  color: string;
  type: 'dev' | 'design' | 'data' | 'pm' | 'ai' | 'qa' | 'devops' | 'security' | 'marketing';
}> = ({ position, color, type }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating animation
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.03;
    }
  });

  const getStationStructure = () => {
    switch (type) {
      case 'dev':
        return (
          <>
            {/* Computer Setup */}
            <Box args={[1.5, 0.8, 0.8]} position={[0, 0.4, -0.3]}>
              <meshStandardMaterial color="#2C3E50" roughness={0.3} metalness={0.7} />
            </Box>
            {/* Multiple Monitors */}
            <Box args={[0.8, 0.6, 0.05]} position={[-0.3, 1, -0.7]}>
              <meshStandardMaterial color="#000" emissive={color} emissiveIntensity={0.5} />
            </Box>
            <Box args={[0.8, 0.6, 0.05]} position={[0.3, 1, -0.7]}>
              <meshStandardMaterial color="#000" emissive={color} emissiveIntensity={0.5} />
            </Box>
            {/* Keyboard */}
            <Box args={[0.6, 0.05, 0.2]} position={[0, 0.82, -0.1]}>
              <meshStandardMaterial color="#1C1C1C" roughness={0.8} />
            </Box>
          </>
        );
      case 'design':
        return (
          <>
            {/* Drawing Tablet */}
            <Box args={[1.2, 0.05, 0.8]} position={[0, 0.82, 0]}>
              <meshStandardMaterial color="#F8F8FF" roughness={0.2} />
            </Box>
            {/* Large Monitor */}
            <Box args={[1.4, 1, 0.05]} position={[0, 1.3, -0.7]}>
              <meshStandardMaterial color="#000" emissive={color} emissiveIntensity={0.6} />
            </Box>
            {/* Color Palette */}
            <Cylinder args={[0.15, 0.15, 0.1]} position={[-0.5, 0.9, 0.3]}>
              <meshStandardMaterial color="#FF6B6B" />
            </Cylinder>
            <Cylinder args={[0.15, 0.15, 0.1]} position={[-0.2, 0.9, 0.3]}>
              <meshStandardMaterial color="#4ECDC4" />
            </Cylinder>
            <Cylinder args={[0.15, 0.15, 0.1]} position={[0.1, 0.9, 0.3]}>
              <meshStandardMaterial color="#45B7D1" />
            </Cylinder>
          </>
        );
      case 'data':
        return (
          <>
            {/* Server Racks */}
            <Box args={[0.3, 1.5, 0.6]} position={[-0.5, 0.75, -0.5]}>
              <meshStandardMaterial color="#34495E" roughness={0.4} metalness={0.8} />
            </Box>
            <Box args={[0.3, 1.5, 0.6]} position={[0.5, 0.75, -0.5]}>
              <meshStandardMaterial color="#34495E" roughness={0.4} metalness={0.8} />
            </Box>
            {/* Data Visualization Screen */}
            <Box args={[1.2, 0.8, 0.05]} position={[0, 1.2, -0.8]}>
              <meshStandardMaterial color="#000" emissive={color} emissiveIntensity={0.7} />
            </Box>
            {/* LED Indicators */}
            {Array.from({ length: 6 }, (_, i) => (
              <Sphere key={i} args={[0.03]} position={[-0.5 + i * 0.2, 1.3, -0.2]}>
                <meshStandardMaterial 
                  color={i % 2 === 0 ? '#00FF00' : '#FF0000'} 
                  emissive={i % 2 === 0 ? '#00FF00' : '#FF0000'}
                  emissiveIntensity={0.8}
                />
              </Sphere>
            ))}
          </>
        );
      case 'ai':
        return (
          <>
            {/* Neural Network Visualization */}
            <Torus args={[0.4, 0.05]} position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
            </Torus>
            <Torus args={[0.6, 0.05]} position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
            </Torus>
            {/* Holographic Display */}
            <Box args={[1, 0.8, 0.05]} position={[0, 1, -0.6]}>
              <meshStandardMaterial 
                color="#000" 
                emissive={color} 
                emissiveIntensity={0.8}
                transparent
                opacity={0.8}
              />
            </Box>
            {/* Brain Model */}
            <Sphere args={[0.2]} position={[0, 1.5, 0]}>
              <meshStandardMaterial 
                color="#FF69B4" 
                emissive="#FF69B4"
                emissiveIntensity={0.3}
                transparent
                opacity={0.7}
              />
            </Sphere>
          </>
        );
      default:
        return (
          <>
            {/* Generic Workstation */}
            <Box args={[1, 0.6, 0.05]} position={[0, 1, -0.5]}>
              <meshStandardMaterial color="#000" emissive={color} emissiveIntensity={0.5} />
            </Box>
            <Box args={[0.5, 0.05, 0.3]} position={[0, 0.82, -0.1]}>
              <meshStandardMaterial color="#1C1C1C" roughness={0.8} />
            </Box>
          </>
        );
    }
  };

  return (
    <group ref={groupRef} position={position}>
      {/* Base Platform - RO style */}
      <Cylinder args={[1.8, 2, 0.3]} position={[0, 0.15, 0]}>
        <meshStandardMaterial 
          color="#2C3E50" 
          roughness={0.3}
          metalness={0.7}
        />
      </Cylinder>
      
      {/* Decorative Base Ring */}
      <Torus args={[1.9, 0.1]} position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={0.4}
          metalness={0.9}
          roughness={0.1}
        />
      </Torus>
      
      {/* Main Desk */}
      <Box args={[2.5, 0.15, 1.8]} position={[0, 0.75, 0]}>
        <meshStandardMaterial 
          color="#8B4513" 
          roughness={0.8}
          normalScale={[0.5, 0.5]}
        />
      </Box>
      
      {/* Desk Legs */}
      <Cylinder args={[0.08, 0.08, 0.6]} position={[-1, 0.45, -0.7]}>
        <meshStandardMaterial color="#696969" metalness={0.8} roughness={0.2} />
      </Cylinder>
      <Cylinder args={[0.08, 0.08, 0.6]} position={[1, 0.45, -0.7]}>
        <meshStandardMaterial color="#696969" metalness={0.8} roughness={0.2} />
      </Cylinder>
      <Cylinder args={[0.08, 0.08, 0.6]} position={[-1, 0.45, 0.7]}>
        <meshStandardMaterial color="#696969" metalness={0.8} roughness={0.2} />
      </Cylinder>
      <Cylinder args={[0.08, 0.08, 0.6]} position={[1, 0.45, 0.7]}>
        <meshStandardMaterial color="#696969" metalness={0.8} roughness={0.2} />
      </Cylinder>
      
      {/* Station-specific equipment */}
      {getStationStructure()}
      
      {/* Chair - RO style */}
      <Cylinder args={[0.35, 0.35, 0.1]} position={[0, 0.9, 1.2]}>
        <meshStandardMaterial color="#8B0000" roughness={0.6} />
      </Cylinder>
      <Cylinder args={[0.4, 0.35, 0.8]} position={[0, 1.3, 1.1]}>
        <meshStandardMaterial color="#8B0000" roughness={0.6} />
      </Cylinder>
      <Cylinder args={[0.05, 0.05, 0.8]} position={[0, 0.6, 1.2]}>
        <meshStandardMaterial color="#2F4F4F" metalness={0.8} roughness={0.2} />
      </Cylinder>
      
      {/* Ambient Light */}
      <pointLight 
        position={[0, 2.5, 0]} 
        color={color} 
        intensity={0.6} 
        distance={6} 
      />
      
      {/* Particle Effects */}
      {Array.from({ length: 8 }, (_, i) => (
        <Sphere key={i} args={[0.02]} position={[
          Math.sin((i / 8) * Math.PI * 2) * 2,
          1.8 + Math.sin(Date.now() * 0.003 + i) * 0.2,
          Math.cos((i / 8) * Math.PI * 2) * 2
        ]}>
          <meshStandardMaterial 
            color={color} 
            emissive={color}
            emissiveIntensity={0.8}
            transparent
            opacity={0.6}
          />
        </Sphere>
      ))}
    </group>
  );
};

// RO-Style Environment Props
export const ROEnvironmentProp: React.FC<{
  type: 'pillar' | 'plant' | 'lamp' | 'statue';
  position: [number, number, number];
  scale?: number;
}> = ({ type, position, scale = 1 }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current && type === 'plant') {
      // Gentle swaying for plants
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2) * 0.05;
    }
  });

  const getPropStructure = () => {
    switch (type) {
      case 'pillar':
        return (
          <>
            <Cylinder args={[0.4, 0.4, 4]} position={[0, 2, 0]}>
              <meshStandardMaterial color="#708090" roughness={0.8} metalness={0.2} />
            </Cylinder>
            <Cylinder args={[0.6, 0.5, 0.3]} position={[0, 0.15, 0]}>
              <meshStandardMaterial color="#2F4F4F" roughness={0.6} metalness={0.4} />
            </Cylinder>
            <Cylinder args={[0.6, 0.5, 0.3]} position={[0, 3.85, 0]}>
              <meshStandardMaterial color="#2F4F4F" roughness={0.6} metalness={0.4} />
            </Cylinder>
          </>
        );
      case 'plant':
        return (
          <>
            <Cylinder args={[0.15, 0.2, 0.6]} position={[0, 0.3, 0]}>
              <meshStandardMaterial color="#8B4513" roughness={0.9} />
            </Cylinder>
            <Sphere args={[0.4]} position={[0, 0.8, 0]}>
              <meshStandardMaterial color="#228B22" roughness={0.8} />
            </Sphere>
            <Cone args={[0.3, 0.6]} position={[0, 1.3, 0]}>
              <meshStandardMaterial color="#006400" roughness={0.8} />
            </Cone>
          </>
        );
      case 'lamp':
        return (
          <>
            <Cylinder args={[0.05, 0.05, 2]} position={[0, 1, 0]}>
              <meshStandardMaterial color="#2F4F4F" metalness={0.8} roughness={0.2} />
            </Cylinder>
            <Sphere args={[0.3]} position={[0, 2.2, 0]}>
              <meshStandardMaterial 
                color="#FFFFE0" 
                emissive="#FFFFE0"
                emissiveIntensity={0.5}
                transparent
                opacity={0.8}
              />
            </Sphere>
            <pointLight position={[0, 2.2, 0]} color="#FFFFE0" intensity={1} distance={8} />
          </>
        );
      case 'statue':
        return (
          <>
            <Box args={[0.6, 0.3, 0.6]} position={[0, 0.15, 0]}>
              <meshStandardMaterial color="#708090" roughness={0.6} metalness={0.3} />
            </Box>
            <Cylinder args={[0.2, 0.25, 1.2]} position={[0, 0.9, 0]}>
              <meshStandardMaterial color="#A0A0A0" roughness={0.7} metalness={0.2} />
            </Cylinder>
            <Sphere args={[0.2]} position={[0, 1.7, 0]}>
              <meshStandardMaterial color="#A0A0A0" roughness={0.7} metalness={0.2} />
            </Sphere>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {getPropStructure()}
    </group>
  );
};
