'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './ParallaxBackground.module.css';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ParallaxLayer {
  id: string;
  speed: number;
  zIndex: number;
  opacity?: number;
  blur?: number;
}

interface ParallaxBackgroundProps {
  layers?: ParallaxLayer[];
  height?: string;
  className?: string;
  children?: React.ReactNode;
}

const defaultLayers: ParallaxLayer[] = [
  { id: 'layer-1', speed: 0.1, zIndex: 1, opacity: 0.3, blur: 2 },
  { id: 'layer-2', speed: 0.3, zIndex: 2, opacity: 0.5, blur: 1 },
  { id: 'layer-3', speed: 0.5, zIndex: 3, opacity: 0.7 },
  { id: 'layer-4', speed: 0.7, zIndex: 4, opacity: 0.9 },
  { id: 'layer-5', speed: 1, zIndex: 5, opacity: 1 },
];

export const ParallaxBackground: React.FC<ParallaxBackgroundProps> = ({
  layers = defaultLayers,
  height = '100vh',
  className = '',
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const layerElements = layerRefs.current.filter(Boolean);

    // Create parallax effect for each layer
    layerElements.forEach((layer, index) => {
      if (!layer) return;

      const layerData = layers[index];
      if (!layerData) return;

      gsap.fromTo(
        layer,
        {
          yPercent: -50 * layerData.speed,
        },
        {
          yPercent: 50 * layerData.speed,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [layers]);

  const setLayerRef = (index: number) => (el: HTMLDivElement | null) => {
    layerRefs.current[index] = el;
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.parallaxContainer} ${className}`}
      style={{ height }}
    >
      {layers.map((layer, index) => (
        <div
          key={layer.id}
          ref={setLayerRef(index)}
          className={styles.parallaxLayer}
          style={{
            zIndex: layer.zIndex,
            opacity: layer.opacity || 1,
            filter: layer.blur ? `blur(${layer.blur}px)` : 'none',
          }}
        >
          <div className={`${styles.layerContent} ${styles[layer.id]}`} />
        </div>
      ))}
      
      {children && (
        <div className={styles.contentLayer}>
          {children}
        </div>
      )}
    </div>
  );
};

export default ParallaxBackground;
