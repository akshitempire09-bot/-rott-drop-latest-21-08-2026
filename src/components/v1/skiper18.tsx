import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export interface ImageCursorTrailProps {
  items: string[];
  children?: React.ReactNode;
  className?: string;
  imgClass?: string;
  distance?: number;
  maxNumberOfImages?: number;
  fadeAnimation?: boolean;
  enabled?: boolean;
}

export const ImageCursorTrail: React.FC<ImageCursorTrailProps> = ({
  items = [],
  children,
  className = '',
  imgClass = '',
  distance = 25,
  maxNumberOfImages = 6,
  fadeAnimation = true,
  enabled = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesLayerRef = useRef<HTMLDivElement>(null);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const imageIndexRef = useRef<number>(0);
  const activeImagesRef = useRef<HTMLImageElement[]>([]);
  const zIndexRef = useRef<number>(1000);

  useEffect(() => {
    if (!enabled || !items || items.length === 0) return;

    // Check for fine pointer (mouse / trackpad)
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const container = containerRef.current;
    const targetElement = container && children ? container : window;

    const handleMouseMove = (e: MouseEvent) => {
      let clientX = e.clientX;
      let clientY = e.clientY;

      // If container is positioned relatively with children, compute relative coords
      if (container && children) {
        const rect = container.getBoundingClientRect();
        clientX = e.clientX - rect.left;
        clientY = e.clientY - rect.top;
      }

      if (!lastPosRef.current) {
        lastPosRef.current = { x: clientX, y: clientY };
        spawnImage(clientX, clientY);
        return;
      }

      const dist = Math.hypot(
        clientX - lastPosRef.current.x,
        clientY - lastPosRef.current.y
      );

      if (dist >= distance) {
        lastPosRef.current = { x: clientX, y: clientY };
        spawnImage(clientX, clientY);
      }
    };

    const spawnImage = (x: number, y: number) => {
      if (!imagesLayerRef.current) return;

      const layer = imagesLayerRef.current;
      const imgSrc = items[imageIndexRef.current % items.length];
      imageIndexRef.current += 1;

      const img = document.createElement('img');
      img.src = imgSrc;
      img.alt = 'cursor trail item';
      img.setAttribute('aria-hidden', 'true');
      img.className = `absolute pointer-events-none select-none object-contain ${imgClass}`;

      // Default styling if no custom size classes provided
      if (!imgClass.includes('w-') && !imgClass.includes('h-')) {
        img.style.width = '110px';
        img.style.height = '110px';
      }

      const rotation = (Math.random() - 0.5) * 28;
      zIndexRef.current += 1;

      img.style.position = children ? 'absolute' : 'fixed';
      img.style.left = `${x}px`;
      img.style.top = `${y}px`;
      img.style.transform = 'translate(-50%, -50%)';
      img.style.zIndex = `${zIndexRef.current}`;
      img.style.pointerEvents = 'none';
      img.style.willChange = 'transform, opacity';
      img.style.filter = 'drop-shadow(0 12px 24px rgba(147, 51, 234, 0.45)) drop-shadow(0 4px 10px rgba(0,0,0,0.5))';

      layer.appendChild(img);
      activeImagesRef.current.push(img);

      // Entrance animation
      gsap.fromTo(
        img,
        {
          scale: 0.15,
          opacity: 0,
          rotation: rotation,
        },
        {
          scale: 1,
          opacity: 1,
          rotation: rotation,
          duration: 0.38,
          ease: 'back.out(2)',
        }
      );

      // Auto fade animation
      if (fadeAnimation) {
        gsap.to(img, {
          scale: 0.75,
          opacity: 0,
          y: '+=20',
          duration: 0.5,
          delay: 1.1,
          ease: 'power2.in',
          onComplete: () => {
            removeImage(img);
          },
        });
      }

      // Cap maximum number of images visible
      if (activeImagesRef.current.length > maxNumberOfImages) {
        const oldestImg = activeImagesRef.current.shift();
        if (oldestImg) {
          gsap.killTweensOf(oldestImg);
          gsap.to(oldestImg, {
            scale: 0.3,
            opacity: 0,
            duration: 0.22,
            ease: 'power2.in',
            onComplete: () => {
              if (oldestImg.parentNode) {
                oldestImg.remove();
              }
            },
          });
        }
      }
    };

    const removeImage = (img: HTMLImageElement) => {
      const idx = activeImagesRef.current.indexOf(img);
      if (idx !== -1) {
        activeImagesRef.current.splice(idx, 1);
      }
      if (img.parentNode) {
        img.remove();
      }
    };

    targetElement.addEventListener('mousemove', handleMouseMove as EventListener);

    return () => {
      targetElement.removeEventListener('mousemove', handleMouseMove as EventListener);
      activeImagesRef.current.forEach((img) => {
        gsap.killTweensOf(img);
        if (img.parentNode) {
          img.remove();
        }
      });
      activeImagesRef.current = [];
    };
  }, [items, distance, maxNumberOfImages, fadeAnimation, imgClass, children]);

  if (!enabled && !children) {
    return null;
  }

  if (children) {
    return (
      <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
        {enabled && (
          <div ref={imagesLayerRef} className="absolute inset-0 pointer-events-none z-[9999]" />
        )}
        {children}
      </div>
    );
  }

  return (
    <div
      ref={imagesLayerRef}
      className={`fixed inset-0 pointer-events-none z-[9999] ${className}`}
      aria-hidden="true"
    />
  );
};

export default ImageCursorTrail;

