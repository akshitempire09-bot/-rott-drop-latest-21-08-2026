import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export interface CrowdCanvasProps {
  src?: string;
  rows?: number;
  cols?: number;
  backgroundColor?: string;
  crowdCount?: number;
  speed?: number;
  className?: string;
  interactive?: boolean;
}

class Peep {
  image: HTMLImageElement;
  rect: [number, number, number, number];
  width: number;
  height: number;
  x: number = 0;
  y: number = 0;
  anchorY: number = 0;
  scaleX: number = 1;
  scaleY: number = 1;
  direction: number = 1;
  speed: number = 1;
  stageWidth: number = 1000;
  stageHeight: number = 600;
  walkTween: gsap.core.Tween | null = null;
  bobTween: gsap.core.Tween | null = null;

  constructor(
    image: HTMLImageElement,
    rect: [number, number, number, number],
    stageWidth: number,
    stageHeight: number
  ) {
    this.image = image;
    this.rect = rect;
    this.width = rect[2];
    this.height = rect[3];
    this.stageWidth = stageWidth;
    this.stageHeight = stageHeight;
    this.setRandomPosition();
  }

  setRandomPosition() {
    this.direction = Math.random() > 0.5 ? 1 : -1;
    // Depth layer from 0 (background) to 1 (foreground)
    const depth = Math.random();
    const scale = 0.55 + depth * 0.55;
    this.scaleX = scale * this.direction;
    this.scaleY = scale;
    this.speed = (0.35 + depth * 0.75) * (Math.random() * 0.4 + 0.8);

    // Anchor Y: Foreground characters sit at the bottom, background characters sit higher up
    const bottomPadding = 20;
    const verticalSpread = this.stageHeight * 0.38;
    this.anchorY = this.stageHeight - bottomPadding - (1 - depth) * verticalSpread;
    this.y = this.anchorY;

    // Distribute randomly across the screen width
    this.x = Math.random() * (this.stageWidth + 200) - 100;
  }

  walk() {
    const margin = this.width * Math.abs(this.scaleX) * 1.5;
    const endX = this.direction === 1 ? this.stageWidth + margin : -margin;
    const startX = this.direction === 1 ? -margin : this.stageWidth + margin;
    const distance = Math.abs(endX - this.x);
    const duration = distance / (this.speed * 42);

    if (this.walkTween) this.walkTween.kill();
    if (this.bobTween) this.bobTween.kill();

    this.walkTween = gsap.to(this, {
      x: endX,
      duration: Math.max(3, duration),
      ease: 'none',
      onComplete: () => {
        this.x = startX;
        this.setRandomPosition();
        this.walk();
      },
    });

    // Subtle natural head/body bobbing
    const bobHeight = 3.5 * this.scaleY;
    this.bobTween = gsap.to(this, {
      y: this.anchorY - bobHeight,
      duration: 0.26 / Math.max(0.4, this.speed * 0.85),
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });
  }

  render(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.scale(this.scaleX, this.scaleY);

    const [sx, sy, sw, sh] = this.rect;
    const drawW = sw;
    const drawH = sh;
    const drawX = -drawW / 2;
    const drawY = -drawH;

    // 1. Solid opaque white silhouette under the character so skin is crisp white
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(drawX + 15, drawY + 20, drawW - 30, drawH - 25, 20);
    ctx.fill();
    ctx.restore();

    // 2. Draw the exact Open Peeps character sprite
    ctx.drawImage(this.image, sx, sy, sw, sh, drawX, drawY, drawW, drawH);

    ctx.restore();
  }

  destroy() {
    if (this.walkTween) this.walkTween.kill();
    if (this.bobTween) this.bobTween.kill();
  }
}

export const CrowdCanvas: React.FC<CrowdCanvasProps> = ({
  src = '/assets/all-peeps.png',
  rows = 15,
  cols = 7,
  backgroundColor = '#3B0764', // Deep purple
  crowdCount = 45,
  speed = 1.0,
  className = '',
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const peepsRef = useRef<Peep[]>([]);
  const animFrameRef = useRef<number>(0);
  const imageLoadedRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const initCrowd = (img: HTMLImageElement) => {
      imageLoadedRef.current = img;
      peepsRef.current.forEach((p) => p.destroy());
      peepsRef.current = [];

      const cellW = img.naturalWidth / cols;
      const cellH = img.naturalHeight / rows;
      const rects: [number, number, number, number][] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          rects.push([c * cellW, r * cellH, cellW, cellH]);
        }
      }

      // Density tuned to screen width
      const targetCount = Math.max(18, Math.min(crowdCount, Math.floor(width / 32)));
      const peeps: Peep[] = [];

      for (let i = 0; i < targetCount; i++) {
        const randomRect = rects[Math.floor(Math.random() * rects.length)];
        const peep = new Peep(img, randomRect, width, height);
        peep.speed *= speed;
        peep.walk();
        peeps.push(peep);
      }

      peepsRef.current = peeps;
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      initCrowd(img);
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      if (imageLoadedRef.current) {
        initCrowd(imageLoadedRef.current);
      }
    };

    window.addEventListener('resize', handleResize);

    // Interactive mouse drift across the crowd
    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const mouseFactor = (e.clientX / width - 0.5) * 18;
      peepsRef.current.forEach((p) => {
        p.x += mouseFactor * (p.scaleY * 0.08);
      });
    };

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    // Animation Render Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep Purple Gradient Background
      if (backgroundColor) {
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, '#1E0B38');
        grad.addColorStop(0.4, backgroundColor);
        grad.addColorStop(1, '#0C0414');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Ambient cyber purple light behind crowd
        ctx.fillStyle = 'rgba(168, 85, 247, 0.12)';
        ctx.fillRect(0, height * 0.45, width, height * 0.55);
      }

      // Sort by anchorY so back-row peeps are drawn first, front-row peeps on top
      const sortedPeeps = [...peepsRef.current].sort((a, b) => a.anchorY - b.anchorY);
      for (let i = 0; i < sortedPeeps.length; i++) {
        sortedPeeps[i].render(ctx);
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      cancelAnimationFrame(animFrameRef.current);
      peepsRef.current.forEach((p) => p.destroy());
    };
  }, [src, rows, cols, backgroundColor, crowdCount, speed, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block ${className}`}
      data-testid="crowd-canvas"
    />
  );
};

export const Skiper39 = CrowdCanvas;
export default CrowdCanvas;
