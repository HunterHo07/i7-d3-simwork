'use client';

import React, { useRef, useEffect, useState, Suspense, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Text, Box, Sphere, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
// import { ROCharacter, ROWorkstation, ROEnvironmentProp } from '../assets/ROAssets';
import styles from './WorldRenderer.module.css';

// Player Character Component with Movement
const PlayerCharacter: React.FC<{
  position: [number, number, number];
  onPositionChange: (pos: [number, number, number]) => void;
}> = ({ position, onPositionChange }) => {
  const characterRef = useRef<THREE.Group>(null);
  const [targetPosition, setTargetPosition] = useState<THREE.Vector3>(new THREE.Vector3(...position));
  const [currentPosition, setCurrentPosition] = useState<THREE.Vector3>(new THREE.Vector3(...position));
  const [isMoving, setIsMoving] = useState(false);

  useFrame((state, delta) => {
    if (characterRef.current && isMoving) {
      // Smooth movement towards target
      currentPosition.lerp(targetPosition, delta * 3);
      characterRef.current.position.copy(currentPosition);

      // Check if reached target
      if (currentPosition.distanceTo(targetPosition) < 0.1) {
        setIsMoving(false);
        onPositionChange([currentPosition.x, currentPosition.y, currentPosition.z]);
      }

      // Character floating animation
      characterRef.current.position.y = currentPosition.y + Math.sin(state.clock.elapsedTime * 3) * 0.05;
    }
  });

  // Handle keyboard movement
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      const moveDistance = 2;
      let newTarget = targetPosition.clone();

      switch (event.key.toLowerCase()) {
        case 'w':
        case 'arrowup':
          newTarget.z -= moveDistance;
          break;
        case 's':
        case 'arrowdown':
          newTarget.z += moveDistance;
          break;
        case 'a':
        case 'arrowleft':
          newTarget.x -= moveDistance;
          break;
        case 'd':
        case 'arrowright':
          newTarget.x += moveDistance;
          break;
        default:
          return;
      }

      // Boundary checks for larger world
      newTarget.x = Math.max(-25, Math.min(25, newTarget.x));
      newTarget.z = Math.max(-25, Math.min(25, newTarget.z));

      setTargetPosition(newTarget);
      setIsMoving(true);
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [targetPosition]);

  return (
    <group ref={characterRef} position={position}>
      {/* Character Body */}
      <Cylinder args={[0.3, 0.2, 1]} position={[0, 0.5, 0]}>
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.2}
        />
      </Cylinder>

      {/* Character Head */}
      <Sphere args={[0.25]} position={[0, 1.3, 0]}>
        <meshStandardMaterial
          color="#b300ff"
          emissive="#b300ff"
          emissiveIntensity={0.3}
        />
      </Sphere>

      {/* Character Name Tag */}
      <Text
        position={[0, 2, 0]}
        fontSize={0.3}
        color="#00d4ff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        You
      </Text>

      {/* Glow effect */}
      <pointLight
        position={[0, 1, 0]}
        color="#00d4ff"
        intensity={0.5}
        distance={3}
      />
    </group>
  );
};

// Enhanced Office Environment with RO-style elements
const OfficeEnvironment: React.FC<{ onStationClick: (stationId: string) => void }> = ({ onStationClick }) => {
  const groupRef = useRef<THREE.Group>(null);

  // Create larger office floor with RO-style tiles
  const FloorComponent = () => (
    <>
      {/* Main floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial
          color="#2a2a4a"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Floor tiles pattern */}
      {Array.from({ length: 10 }, (_, i) =>
        Array.from({ length: 10 }, (_, j) => (
          <mesh
            key={`tile-${i}-${j}`}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[(i - 4.5) * 5, 0.01, (j - 4.5) * 5]}
          >
            <planeGeometry args={[4.8, 4.8]} />
            <meshStandardMaterial
              color={(i + j) % 2 === 0 ? "#1e1e3a" : "#252545"}
              roughness={0.9}
            />
          </mesh>
        ))
      )}
    </>
  );

  // Enhanced RO-style Workstation
  const Workstation: React.FC<{
    position: [number, number, number];
    color: string;
    label: string;
    stationId: string;
  }> = ({ position, color, label, stationId }) => {
    const meshRef = useRef<THREE.Group>(null);
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
      if (meshRef.current) {
        // Gentle floating animation
        meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.05;

        // Gentle rotation when hovered
        if (hovered) {
          meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 4) * 0.1;
        }
      }
    });

    const handleClick = () => {
      onStationClick(stationId);
    };

    return (
      <group ref={meshRef} position={position}>
        {/* Station Base Platform */}
        <Box
          args={[3, 0.2, 3]}
          position={[0, 0, 0]}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onClick={handleClick}
        >
          <meshStandardMaterial
            color={hovered ? color : '#2a2a4a'}
            emissive={color}
            emissiveIntensity={hovered ? 0.4 : 0.1}
            roughness={0.3}
            metalness={0.7}
          />
        </Box>

        {/* Main Desk */}
        <Box args={[2.5, 0.15, 1.5]} position={[0, 0.6, 0]}>
          <meshStandardMaterial
            color="#1a1a3a"
            roughness={0.2}
            metalness={0.8}
          />
        </Box>

        {/* Monitor */}
        <Box args={[1.4, 1, 0.1]} position={[0, 1.3, -0.4]}>
          <meshStandardMaterial
            color="#000000"
            emissive={color}
            emissiveIntensity={0.6}
          />
        </Box>

        {/* Monitor Stand */}
        <Cylinder args={[0.05, 0.05, 0.5]} position={[0, 0.9, -0.4]}>
          <meshStandardMaterial color="#333" />
        </Cylinder>

        {/* Chair */}
        <Cylinder args={[0.4, 0.4, 0.1]} position={[0, 0.8, 1]}>
          <meshStandardMaterial color="#1a1a3a" />
        </Cylinder>
        <Cylinder args={[0.05, 0.05, 0.6]} position={[0, 0.5, 1]}>
          <meshStandardMaterial color="#333" />
        </Cylinder>

        {/* Station Label */}
        <Text
          position={[0, 2.2, 0]}
          fontSize={0.4}
          color={color}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          {label}
        </Text>

        {/* Interaction Indicator */}
        {hovered && (
          <Text
            position={[0, 2.8, 0]}
            fontSize={0.25}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#000000"
          >
            Click to Enter
          </Text>
        )}

        {/* Ambient Light */}
        <pointLight
          position={[0, 2, 0]}
          color={color}
          intensity={hovered ? 1 : 0.3}
          distance={5}
        />

        {/* Particle Effect */}
        {hovered && (
          <group>
            {Array.from({ length: 8 }, (_, i) => (
              <Sphere key={i} args={[0.02]} position={[
                Math.sin((i / 8) * Math.PI * 2) * 1.5,
                1.5 + Math.sin(Date.now() * 0.01 + i) * 0.3,
                Math.cos((i / 8) * Math.PI * 2) * 1.5
              ]}>
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={0.8}
                />
              </Sphere>
            ))}
          </group>
        )}
      </group>
    );
  };

  // Environment decorations
  const EnvironmentDecorations = () => (
    <group>
      {/* Office Pillars */}
      {[[-15, 0, -15], [15, 0, -15], [-15, 0, 15], [15, 0, 15]].map((pos, i) => (
        <Cylinder key={`pillar-${i}`} args={[0.5, 0.5, 4]} position={[pos[0], 2, pos[2]]}>
          <meshStandardMaterial color="#1a1a3a" roughness={0.3} metalness={0.7} />
        </Cylinder>
      ))}

      {/* Ceiling Lights */}
      {Array.from({ length: 5 }, (_, i) =>
        Array.from({ length: 5 }, (_, j) => (
          <group key={`light-${i}-${j}`} position={[(i - 2) * 8, 5, (j - 2) * 8]}>
            <Box args={[1, 0.1, 1]}>
              <meshStandardMaterial
                color="#ffffff"
                emissive="#ffffff"
                emissiveIntensity={0.3}
              />
            </Box>
            <pointLight
              color="#ffffff"
              intensity={0.8}
              distance={12}
              decay={2}
            />
          </group>
        ))
      )}

      {/* Wall Decorations */}
      <Box args={[50, 6, 0.5]} position={[0, 3, -25]}>
        <meshStandardMaterial color="#1a1a3a" />
      </Box>
      <Box args={[50, 6, 0.5]} position={[0, 3, 25]}>
        <meshStandardMaterial color="#1a1a3a" />
      </Box>
      <Box args={[0.5, 6, 50]} position={[-25, 3, 0]}>
        <meshStandardMaterial color="#1a1a3a" />
      </Box>
      <Box args={[0.5, 6, 50]} position={[25, 3, 0]}>
        <meshStandardMaterial color="#1a1a3a" />
      </Box>
    </group>
  );

  return (
    <group ref={groupRef}>
      {/* Floor */}
      <FloorComponent />

      {/* Environment Decorations */}
      <EnvironmentDecorations />

      {/* Workstations in RO-style layout */}
      <Workstation
        position={[-12, 0, -12]}
        color="#00d4ff"
        label="Dev Desk"
        stationId="dev-desk"
      />
      <Workstation
        position={[12, 0, -12]}
        color="#b300ff"
        label="Design Bay"
        stationId="design-bay"
      />
      <Workstation
        position={[-12, 0, 12]}
        color="#00ff88"
        label="Data Station"
        stationId="data-station"
      />
      <Workstation
        position={[12, 0, 12]}
        color="#ff0080"
        label="PM Board"
        stationId="pm-board"
      />
      <Workstation
        position={[0, 0, 0]}
        color="#ff6600"
        label="AI Lab"
        stationId="ai-lab"
      />

      {/* Additional workstations for bigger world */}
      <Workstation
        position={[-20, 0, 0]}
        color="#ffff00"
        label="QA Station"
        stationId="qa-station"
      />
      <Workstation
        position={[20, 0, 0]}
        color="#ff00ff"
        label="DevOps Hub"
        stationId="devops-hub"
      />
      <Workstation
        position={[0, 0, -20]}
        color="#00ffff"
        label="Security Desk"
        stationId="security-desk"
      />
      <Workstation
        position={[0, 0, 20]}
        color="#ffa500"
        label="Marketing Bay"
        stationId="marketing-bay"
      />

      {/* Ambient lighting */}
      <ambientLight intensity={0.4} color="#ffffff" />
      <directionalLight
        position={[20, 20, 10]}
        intensity={1.2}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />

      {/* Atmospheric lighting */}
      <hemisphereLight
        skyColor="#4a4a8a"
        groundColor="#1a1a3a"
        intensity={0.6}
      />
    </group>
  );
};

// Enhanced Camera Controller with player following
const CameraController: React.FC<{ playerPosition: [number, number, number] }> = ({ playerPosition }) => {
  const { camera } = useThree();
  const targetPosition = useRef(new THREE.Vector3());
  const currentPosition = useRef(new THREE.Vector3());

  useEffect(() => {
    // Set initial isometric camera position
    currentPosition.current.set(15, 15, 15);
    camera.position.copy(currentPosition.current);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  useFrame((state, delta) => {
    // Follow player with smooth camera movement
    targetPosition.current.set(
      playerPosition[0] + 15,
      15,
      playerPosition[2] + 15
    );

    // Smooth camera following
    currentPosition.current.lerp(targetPosition.current, delta * 2);
    camera.position.copy(currentPosition.current);

    // Look at player position
    camera.lookAt(playerPosition[0], 0, playerPosition[2]);
  });

  return null;
};

// Loading fallback
const LoadingScreen: React.FC = () => (
  <div className={styles.loadingScreen}>
    <div className={styles.loadingSpinner} />
    <p>Loading SimWork Office...</p>
  </div>
);

// Main WorldRenderer component
interface WorldRendererProps {
  onStationClick?: (stationId: string) => void;
  className?: string;
}

export const WorldRenderer: React.FC<WorldRendererProps> = ({
  onStationClick,
  className = ''
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [playerPosition, setPlayerPosition] = useState<[number, number, number]>([0, 0, -15]);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handlePlayerMove = useCallback((newPosition: [number, number, number]) => {
    setPlayerPosition(newPosition);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className={`${styles.worldContainer} ${className}`}>
      <Canvas
        shadows
        camera={{ position: [15, 15, 15], fov: 50 }}
        className={styles.canvas}
      >
        <Suspense fallback={null}>
          <CameraController playerPosition={playerPosition} />
          <OfficeEnvironment onStationClick={onStationClick || (() => {})} />
          <PlayerCharacter
            position={playerPosition}
            onPositionChange={handlePlayerMove}
          />
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            maxPolarAngle={Math.PI / 2.2}
            minDistance={8}
            maxDistance={40}
            target={[playerPosition[0], 0, playerPosition[2]]}
          />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
      
      {/* UI Overlay */}
      <div className={styles.uiOverlay}>
        <div className={styles.miniMap}>
          <h4>SimWork Office</h4>
          <div className={styles.mapGrid}>
            <div className={styles.mapStation} style={{ backgroundColor: '#00d4ff' }}>Dev</div>
            <div className={styles.mapStation} style={{ backgroundColor: '#b300ff' }}>Design</div>
            <div className={styles.mapStation} style={{ backgroundColor: '#00ff88' }}>Data</div>
            <div className={styles.mapStation} style={{ backgroundColor: '#ff0080' }}>PM</div>
            <div className={styles.mapStation} style={{ backgroundColor: '#ff6600' }}>AI</div>
            <div className={styles.mapStation} style={{ backgroundColor: '#ffff00' }}>QA</div>
            <div className={styles.mapStation} style={{ backgroundColor: '#ff00ff' }}>DevOps</div>
            <div className={styles.mapStation} style={{ backgroundColor: '#00ffff' }}>Security</div>
            <div className={styles.mapStation} style={{ backgroundColor: '#ffa500' }}>Marketing</div>
          </div>
          <div className={styles.playerIndicator}>
            <span>📍 You</span>
          </div>
        </div>

        <div className={styles.controls}>
          <h4>Controls</h4>
          <p>⌨️ WASD or Arrow Keys to move</p>
          <p>🖱️ Click & Drag to rotate camera</p>
          <p>🔍 Scroll to zoom</p>
          <p>🎯 Click stations to start quests</p>
          <p>🚶‍♂️ Walk around the office freely</p>
        </div>
      </div>
    </div>
  );
};

export default WorldRenderer;
