"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function GlobePoints() {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate sphere point coordinates
  const positions = useMemo(() => {
    const pts = [];
    const radius = 2.2;
    const count = 1200;
    
    for (let i = 0; i < count; i++) {
      // Golden spiral distribution for uniform sphere points
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      
      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);
      
      pts.push(x, y, z);
    }
    return new Float32Array(pts);
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      // Rotate the globe point cloud slowly
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
      pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#00ff88"
        size={0.045}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

function OrbitingRings() {
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ringRef1.current) {
      ringRef1.current.rotation.y = t * 0.45;
      ringRef1.current.rotation.x = Math.PI / 3;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.y = -t * 0.3;
      ringRef2.current.rotation.x = -Math.PI / 4;
      ringRef2.current.rotation.z = t * 0.1;
    }
  });

  return (
    <>
      {/* Ring 1 - Cyan */}
      <mesh ref={ringRef1}>
        <ringGeometry args={[2.5, 2.53, 64]} />
        <meshBasicMaterial color="#00e5ff" side={THREE.DoubleSide} transparent opacity={0.35} />
      </mesh>
      
      {/* Ring 2 - Purple */}
      <mesh ref={ringRef2}>
        <ringGeometry args={[2.8, 2.82, 64]} />
        <meshBasicMaterial color="#bd00ff" side={THREE.DoubleSide} transparent opacity={0.2} />
      </mesh>
    </>
  );
}

export default function ThreeGlobe() {
  return (
    <div className="w-full h-[400px] md:h-[500px] relative flex justify-center items-center">
      {/* Tech indicators layer in background */}
      <div className="absolute inset-0 border border-cyber-green/10 rounded-full w-72 h-72 md:w-96 md:h-96 m-auto pointer-events-none animate-spin [animation-duration:40s] flex items-center justify-center opacity-30">
        <div className="border border-dashed border-cyber-cyan/15 rounded-full w-[80%] h-[80%] animate-spin [animation-duration:20s] [animation-direction:reverse]" />
      </div>

      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} className="w-full h-full">
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={2} />
        <GlobePoints />
        <OrbitingRings />
      </Canvas>
    </div>
  );
}
