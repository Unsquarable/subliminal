import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { useBookStore } from './bookStore';

/**
 * Simplified 3D Book component inspired by babel-catalogue
 * @see https://github.com/modellingDH/babel-catalogue
 */
export function Book({ position = [0, 0, 0] }) {
  const groupRef = useRef();
  const frontCoverRef = useRef();
  const backCoverRef = useRef();
  const pagesRef = useRef();
  
  const { 
    isOpen, 
    frontHinge, 
    backHinge, 
    currentPage, 
    totalPages, 
    glowIntensity, 
    emotion,
    dimensions,
    spineRotation,
    tilt,
    scale,
    pageOpacity,
    pageColor,
    coverColor,
    coverOpacity,
    spineColor,
    frontCoverText,
    coverTextColor
  } = useBookStore();
  
  // Book dimensions (from config)
  const width = dimensions.width;
  const height = dimensions.height;
  const depth = dimensions.depth;
  const coverThickness = 0.05;
  
  // Animate covers
  useFrame((state, delta) => {
    if (frontCoverRef.current) {
      const targetRotation = isOpen ? -frontHinge : 0;
      frontCoverRef.current.rotation.y = THREE.MathUtils.lerp(
        frontCoverRef.current.rotation.y,
        targetRotation,
        delta * 3
      );
    }
    if (backCoverRef.current) {
      const targetRotation = isOpen ? backHinge : 0;
      backCoverRef.current.rotation.y = THREE.MathUtils.lerp(
        backCoverRef.current.rotation.y,
        targetRotation,
        delta * 3
      );
    }
    
    // Subtle breathing animation
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    }
  });
  
  // Generate page lines
  const pageLines = useMemo(() => {
    const lines = [];
    const lineCount = 12;
    for (let i = 0; i < lineCount; i++) {
      lines.push(
        <mesh key={i} position={[0, height * 0.3 - i * 0.18, 0.01]}>
          <planeGeometry args={[width * 0.7, 0.02]} />
          <meshBasicMaterial color="#333" opacity={0.3} transparent />
        </mesh>
      );
    }
    return lines;
  }, [width, height]);
  
  return (
    <group 
      ref={groupRef} 
      position={position}
      rotation={[0, spineRotation, tilt]}
      scale={scale}
    >
      {/* Spine */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[depth, height, coverThickness]} />
        <meshStandardMaterial 
          color={spineColor} 
          roughness={0.8}
          transparent={coverOpacity < 1}
          opacity={coverOpacity || 1}
        />
      </mesh>
      
      {/* Front Cover (hinged on left edge) */}
      <group ref={frontCoverRef} position={[-depth / 2, 0, 0]}>
        <mesh position={[-width / 2, 0, 0]}>
          <boxGeometry args={[width, height, coverThickness]} />
          <meshStandardMaterial 
            color={coverColor} 
            roughness={0.7}
            transparent={coverOpacity < 1}
            opacity={coverOpacity || 1}
          />
        </mesh>
        {/* Cover text (only if provided) */}
        {frontCoverText && (
          <Text
            position={[-width / 2, height * 0.1, coverThickness / 2 + 0.01]}
            fontSize={0.25}
            color={coverTextColor}
            anchorX="center"
            anchorY="middle"
          >
            {frontCoverText}
          </Text>
        )}
      </group>
      
      {/* Back Cover (hinged on right edge) */}
      <group ref={backCoverRef} position={[depth / 2, 0, 0]}>
        <mesh position={[width / 2, 0, 0]}>
          <boxGeometry args={[width, height, coverThickness]} />
          <meshStandardMaterial 
            color={coverColor} 
            roughness={0.7}
            transparent={coverOpacity < 1}
            opacity={coverOpacity || 1}
          />
        </mesh>
      </group>
      
      {/* Pages (visible when open) */}
      {isOpen && (
        <group ref={pagesRef} position={[0, 0, 0]}>
          {/* Left page */}
          <mesh position={[-width / 2 - depth / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[width * 0.95, height * 0.95]} />
            <meshStandardMaterial 
              color={pageColor} 
              emissive={pageColor}
              emissiveIntensity={glowIntensity * 0.1}
              transparent={pageOpacity < 1}
              opacity={pageOpacity}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Left page lines */}
          <group position={[-width / 2 - depth / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
            {pageLines}
          </group>
          
          {/* Right page */}
          <mesh position={[width / 2 + depth / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[width * 0.95, height * 0.95]} />
            <meshStandardMaterial 
              color={pageColor}
              emissive={pageColor}
              emissiveIntensity={glowIntensity * 0.1}
              transparent={pageOpacity < 1}
              opacity={pageOpacity}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Right page lines */}
          <group position={[width / 2 + depth / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            {pageLines}
          </group>
          
          {/* Page number */}
          <Text
            position={[width / 2 + depth / 2 + 0.01, -height * 0.4, 0]}
            rotation={[0, Math.PI / 2, 0]}
            fontSize={0.12}
            color="#666"
            anchorX="center"
          >
            {currentPage + 1} / {totalPages}
          </Text>
        </group>
      )}
      
      {/* Emotion glow effect */}
      {emotion && (
        <pointLight
          position={[0, 0, 2]}
          color={emotion === 'focus' ? '#4CAF50' : emotion === 'paradox' ? '#f44336' : '#2196F3'}
          intensity={2}
          distance={5}
        />
      )}
    </group>
  );
}

