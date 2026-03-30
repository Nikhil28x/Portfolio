import { useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const RAIN_COUNT = 600;
const RAIN_AREA = 40;
const RAIN_HEIGHT = 30;

const Rain = () => {
  const meshRef = useRef<THREE.Points>(null);
  const data = useScroll();

  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(RAIN_COUNT * 3);
    const vel = new Float32Array(RAIN_COUNT);
    for (let i = 0; i < RAIN_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * RAIN_AREA;
      pos[i * 3 + 1] = Math.random() * RAIN_HEIGHT;
      pos[i * 3 + 2] = (Math.random() - 0.5) * RAIN_AREA;
      vel[i] = 0.2 + Math.random() * 0.3;
    }
    return [pos, vel];
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    const scroll = data.range(0.1, 0.5);
    const intensity = Math.min(scroll * 2, 1);

    // Update material opacity based on scroll
    const mat = meshRef.current.material as THREE.PointsMaterial;
    mat.opacity = intensity * 0.6;

    if (intensity <= 0.01) return;

    const posAttr = meshRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < RAIN_COUNT; i++) {
      arr[i * 3 + 1] -= velocities[i] * intensity * delta * 60;

      // Reset drops that fall below
      if (arr[i * 3 + 1] < -5) {
        arr[i * 3 + 1] = RAIN_HEIGHT;
        arr[i * 3] = (Math.random() - 0.5) * RAIN_AREA;
        arr[i * 3 + 2] = (Math.random() - 0.5) * RAIN_AREA;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        color="#b0c4de"
        size={0.08}
        transparent
        opacity={0}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
};

export default Rain;
