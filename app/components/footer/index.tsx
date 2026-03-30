import { Svg, Text, useCursor, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { isMobile } from "react-device-detect";
import * as THREE from "three";
import { FOOTER_LINKS } from "../../constants";
import { FooterLink } from "../../types";

const FooterLinkItem = ({ link }: { link: FooterLink }) => {
  const textRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const onPointerOver = () => setHovered(true);
  const onPointerOut = () => setHovered(false);
  const onClick = () => window.open(link.url, '_blank');
  const onPointerMove = (e: MouseEvent) => {
    if (isMobile) return;
    const hoverDiv = document.getElementById(`footer-link-${link.name}`);
    gsap.to(hoverDiv, {
      top: `${e.clientY - 30}px`,
      left: `${e.clientX}px`,
      duration: 0.4,
    });
  };

  const fontProps = {
    font: "./Vercetti-Regular.woff",
    fontSize: 0.22,
    color: 'white',
    onPointerOver,
    onPointerMove,
    onPointerOut,
    onClick,
  };

  useEffect(() => {
    const existingDiv = document.getElementById(`footer-link-${link.name}`);
    if (!existingDiv) {
      const hoverDiv = document.createElement('div');
      hoverDiv.id = `footer-link-${link.name}`;
      hoverDiv.textContent = link.hoverText ?? link.name.toUpperCase();
      hoverDiv.style.position = 'fixed';
      hoverDiv.style.zIndex = '10';
      hoverDiv.style.top = '-100px';
      hoverDiv.style.opacity = '0';
      hoverDiv.style.left = window.innerWidth / 2 + 'px';
      hoverDiv.style.fontSize = '0.7rem';
      hoverDiv.style.letterSpacing = '0.15em';
      hoverDiv.style.color = 'rgba(255,255,255,0.85)';
      hoverDiv.style.pointerEvents = 'none';
      hoverDiv.style.transform = 'translateX(-50%)';
      document.body.appendChild(hoverDiv);
    }

    return () => {
      const div = document.getElementById(`footer-link-${link.name}`);
      if (div) div.remove();
    };
  }, [link.name])

  useEffect(() => {
    if (isMobile) return;

    const hoverDiv = document.getElementById(`footer-link-${link.name}`);

    if (hovered) {
      gsap.fromTo(hoverDiv, { opacity: 0, y: 4 }, { opacity: 1, y: 0, delay: 0.1, duration: 0.25 });
    } else {
      gsap.to(hoverDiv, { opacity: 0, duration: 0.2 });
    }

    gsap.to(textRef.current, {
      letterSpacing: hovered ? 0.25 : 0,
      duration: 0.3,
    });

    return () => {
      gsap.killTweensOf(hoverDiv);
      gsap.killTweensOf(textRef.current);
    }
  }, [hovered, link.name]);

  useCursor(hovered);

  if (isMobile) {
    return <Svg onClick={onClick} scale={0.0015} position={[0.1, 0.25, 0]} src={`/${link.icon}`} />;
  }

  return (
    <Text ref={textRef} {...fontProps}>
      {link.name.toUpperCase()}
    </Text>
  );
}

const Footer = () => {
  const groupRef = useRef<THREE.Group>(null);
  const titleRef = useRef<THREE.Group>(null);
  const data = useScroll();

  useFrame(() => {
    const d = data.range(0.8, 0.2);
    if (groupRef.current) {
      groupRef.current.visible = d > 0;
    }
    if (titleRef.current) {
      titleRef.current.children.forEach((text, i) => {
        /* eslint-disable  @typescript-eslint/no-explicit-any */
        (text as any).fillOpacity = THREE.MathUtils.lerp((text as any).fillOpacity ?? 0, d, 0.1 + i * 0.02);
      });
    }
  });

  const getLinks = () => {
    return FOOTER_LINKS.map((link, i) => {
      return (
        <group key={i} position={[i * (isMobile ? 1.3 : 2.4), 0, 0]}>
          <FooterLinkItem link={link} />
        </group>
      );
    });
  };

  const fontProps = {
    font: "./soria-font.ttf",
    fontSize: 0.35,
    color: 'white',
  };

  const connectionTitle = 'connections'.toUpperCase();

  return (
    <group position={[0, -44, 18]} rotation={[-Math.PI / 2, 0, 0]} ref={groupRef}>
      <group ref={titleRef} position={[isMobile ? -2.2 : -2.5, 2.5, 0]}>
        {connectionTitle.split('').map((char, i) => (
          <Text key={i} {...fontProps} position={[i * (isMobile ? 0.32 : 0.54), 0, 0]} fillOpacity={0}>
            {char}
          </Text>
        ))}
      </group>
      <group position={[isMobile ? -2.5 : -3.6, 0, 0]}>
        {getLinks()}
      </group>
    </group>
  );
};

export default Footer;