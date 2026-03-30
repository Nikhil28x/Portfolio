import { Text, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { usePortalStore } from "@stores";
import { useRef } from "react";
import { isMobile } from "react-device-detect";
import * as THREE from 'three';
import GridTile from "./GridTile";
import Projects from "./projects";
import Work from "./work";

const Experience = () => {
  const titleRef = useRef<THREE.Group>(null);
  const groupRef = useRef<THREE.Group>(null);
  const data = useScroll();
  const isActive = usePortalStore((state) => !!state.activePortalId);
  const hasAnimatedIn = useRef(false);

  const fontProps = {
    font: "./soria-font.ttf",
    fontSize: 0.4,
    color: 'white',
  };

  useFrame((_, delta) => {
    const d = data.range(0.8, 0.2);
    const e = data.range(0.7, 0.2);

    if (groupRef.current && !isActive) {
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        d > 0.01 ? -1 : -30,
        10,
        delta
      );
      groupRef.current.visible = groupRef.current.position.y > -28;
    }

    // Trigger the one-shot drop-in animation when section enters view
    if (d > 0.05 && !hasAnimatedIn.current && titleRef.current) {
      hasAnimatedIn.current = true;
      titleRef.current.children.forEach((text, i) => {
        // Start offset above, drop into place with stagger
        (text as THREE.Object3D).position.y = 8 - i * 0.6;
        gsap.to((text as THREE.Object3D).position, {
          y: 0,
          duration: 0.8,
          delay: i * 0.04,
          ease: 'power3.out',
        });
      });
    }

    // Reset so it can re-animate if user scrolls back
    if (d < 0.01 && hasAnimatedIn.current) {
      hasAnimatedIn.current = false;
      if (titleRef.current) {
        titleRef.current.children.forEach((text, i) => {
          (text as THREE.Object3D).position.y = 8 - i * 0.6;
        });
      }
    }

    if (titleRef.current) {
      titleRef.current.children.forEach((text) => {
        /* eslint-disable  @typescript-eslint/no-explicit-any */
        (text as any).fillOpacity = THREE.MathUtils.lerp(
          (text as any).fillOpacity ?? 0,
          e,
          0.08
        );
      });
    }
  });

  const getTitle = () => {
    const title = 'experience'.toUpperCase();
    return title.split('').map((char, i) => {
      const diff = isMobile ? 0.4 : 0.8;
      return (
        <Text key={i} {...fontProps} fillOpacity={0} position={[i * diff, 8 - i * 0.6, 1]}>{char}</Text>
      );
    });
  };

  return (
    <group position={[0, -41.5, 12]} rotation={[-Math.PI / 2, 0 ,-Math.PI / 2]}>
      <group rotation={[0, 0, Math.PI / 2]}>
        <group ref={titleRef} position={[isMobile ? -1.8 : -3.6, 2, -2]}>
          {getTitle()}
        </group>

        <group position={[0, -1, 0]} ref={groupRef}>
          <GridTile title='WORK AND EDUCATION'
            id="work"
            color='#a3b8cc'
            textAlign='left'
            position={new THREE.Vector3(isMobile ? -1 : -2, 0, isMobile ? 0.4 : 0)}>
            <Work/>
          </GridTile>
          <GridTile title='SIDE PROJECTS'
            id="projects"
            color='#8faabe'
            textAlign='right'
            position={new THREE.Vector3(isMobile ? 1 : 2, 0, 0)}>
            <Projects/>
          </GridTile>
        </group>
      </group>
    </group>
  );
};

export default Experience;