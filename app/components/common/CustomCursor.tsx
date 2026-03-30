'use client';

import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { isMobile } from 'react-device-detect';

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMobile) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0 });

    const handleMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        opacity: 1,
        duration: 0.08,
        ease: 'none',
        overwrite: true,
      });
    };

    // Watch for Three.js useCursor changing body cursor to pointer
    const observer = new MutationObserver(() => {
      const cur = document.body.style.cursor;
      const isPointer = cur === 'pointer';
      gsap.to(cursor, {
        scale: isPointer ? 2.2 : 1,
        borderColor: isPointer ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.75)',
        duration: 0.2,
        overwrite: 'auto',
      });
    });

    observer.observe(document.body, { attributes: true, attributeFilter: ['style'] });
    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  if (isMobile) return null;

  return (
    <div
      ref={cursorRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        border: '1.5px solid rgba(255,255,255,0.75)',
        backgroundColor: 'transparent',
        pointerEvents: 'none',
        zIndex: 99999,
        willChange: 'transform',
      }}
    />
  );
};

export default CustomCursor;
