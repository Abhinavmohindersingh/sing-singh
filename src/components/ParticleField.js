import React, { useState, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ParticleField = ({ mouse }) => {
  const mesh = useRef();
  const [particles, setParticles] = useState(null);
  const originalPositions = useRef(null);
  const mouseInfluence = useRef({ x: 0, y: 0, strength: 0 });

  useEffect(() => {
    const particleCount = 1800;
    const positions = new Float32Array(particleCount * 3);
    const originalPos = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const radius = 2.2;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / (particleCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;

      const x = Math.cos(theta) * radiusAtY * radius;
      const z = Math.sin(theta) * radiusAtY * radius;
      const yPos = y * radius;

      positions[i * 3] = x;
      positions[i * 3 + 1] = yPos;
      positions[i * 3 + 2] = z;

      originalPos[i * 3] = x;
      originalPos[i * 3 + 1] = yPos;
      originalPos[i * 3 + 2] = z;

      const normalizedY = (y + 1) / 2;
      const hue = 0.7 - normalizedY * 0.4;
      const saturation = 0.8 + normalizedY * 0.2;
      const lightness = 0.5 + normalizedY * 0.3;

      const color = new THREE.Color().setHSL(hue, saturation, lightness);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = 0.8 + Math.random() * 0.4;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    originalPositions.current = originalPos;
    setParticles(geometry);
  }, []);

  useFrame((state) => {
    if (mesh.current && particles && originalPositions.current) {
      const targetMouseX = mouse.x * 4;
      const targetMouseY = mouse.y * 4;
      const mouseActivity = Math.abs(mouse.x) + Math.abs(mouse.y);

      mouseInfluence.current.x += (targetMouseX - mouseInfluence.current.x) * 0.15;
      mouseInfluence.current.y += (targetMouseY - mouseInfluence.current.y) * 0.15;
      mouseInfluence.current.strength += (mouseActivity > 0.05 ? 1 : 0 - mouseInfluence.current.strength) * 0.08;

      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.2;
      mesh.current.rotation.y += 0.008;
      mesh.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.1) * 0.1;

      const positions = particles.attributes.position.array;
      const colors = particles.attributes.color.array;
      const sizes = particles.attributes.size.array;
      const originalPos = originalPositions.current;

      for (let i = 0; i < positions.length; i += 3) {
        const originalX = originalPos[i];
        const originalY = originalPos[i + 1];
        const originalZ = originalPos[i + 2];

        const mouseDistance = Math.sqrt(
          Math.pow(originalX - mouseInfluence.current.x, 2) +
            Math.pow(originalY - mouseInfluence.current.y, 2) +
            Math.pow(originalZ, 2)
        );

        const maxInfluenceDistance = 4;
        const influence = Math.max(0, 1 - mouseDistance / maxInfluenceDistance) * mouseInfluence.current.strength;

        const pushStrength = influence * 2.5;
        const directionX = originalX - mouseInfluence.current.x;
        const directionY = originalY - mouseInfluence.current.y;
        const directionZ = originalZ;
        const directionLength = Math.sqrt(directionX * directionX + directionY * directionY + directionZ * directionZ);

        let deformX = 0,
          deformY = 0,
          deformZ = 0;
        if (directionLength > 0) {
          deformX = (directionX / directionLength) * pushStrength;
          deformY = (directionY / directionLength) * pushStrength;
          deformZ = (directionZ / directionLength) * pushStrength * 0.7;
        }

        const timeOffset = i * 0.01;
        const floatX = Math.sin(state.clock.elapsedTime * 0.3 + timeOffset) * 0.04;
        const floatY = Math.cos(state.clock.elapsedTime * 0.2 + timeOffset) * 0.04;
        const floatZ = Math.sin(state.clock.elapsedTime * 0.25 + timeOffset * 1.5) * 0.04;

        const springStrength = 0.12;
        const targetX = originalX + deformX + floatX;
        const targetY = originalY + deformY + floatY;
        const targetZ = originalZ + deformZ + floatZ;

        positions[i] += (targetX - positions[i]) * springStrength;
        positions[i + 1] += (targetY - positions[i + 1]) * springStrength;
        positions[i + 2] += (targetZ - positions[i + 2]) * springStrength;

        const normalizedY = (originalY + 3) / 6;
        let baseHue;
        if (normalizedY < 0.3) {
          baseHue = 0.8;
        } else if (normalizedY < 0.7) {
          baseHue = 0.6;
        } else {
          baseHue = 0.9;
        }

        const interactionHue = baseHue + influence * 0.3 + Math.sin(state.clock.elapsedTime + timeOffset) * 0.1;
        const color = new THREE.Color().setHSL(
          interactionHue,
          0.8 + influence * 0.2,
          0.5 + influence * 0.4 + Math.sin(state.clock.elapsedTime * 0.5 + timeOffset) * 0.1
        );
        colors[i] = color.r;
        colors[i + 1] = color.g;
        colors[i + 2] = color.b;

        const baseSize = 0.2 + Math.sin(state.clock.elapsedTime * 0.4 + timeOffset) * 0.15;
        const interactionSize = influence * 0.8;
        sizes[i / 3] = baseSize + interactionSize;
      }

      particles.attributes.position.needsUpdate = true;
      particles.attributes.color.needsUpdate = true;
      particles.attributes.size.needsUpdate = true;
    }
  });

  if (!particles) return null;

  return (
    <points ref={mesh}>
      <bufferGeometry attach="geometry" {...particles} />
      <pointsMaterial
        attach="material"
        vertexColors
        size={0.04}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.95}
        blending={THREE.AdditiveBlending}
        alphaTest={0.001}
        depthWrite={false}
      />
    </points>
  );
};

export default ParticleField; 