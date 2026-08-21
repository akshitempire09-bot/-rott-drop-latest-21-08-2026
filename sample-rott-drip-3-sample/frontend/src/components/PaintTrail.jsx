import { useEffect, useRef } from 'react';

export default function PaintTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let raf;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let last = 0;
    const onMove = (e) => {
      const now = performance.now();
      if (now - last < 24) return;
      last = now;
      for (let i = 0; i < 3; i++) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 14,
          y: e.clientY + (Math.random() - 0.5) * 14,
          r: Math.random() * 5 + 2,
          a: 0.9,
          vx: (Math.random() - 0.5) * 1.2,
          vy: Math.random() * 1.5 + 0.4,
        });
      }
      if (particles.length > 260) particles = particles.slice(-260);
    };
    window.addEventListener('mousemove', onMove);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.a -= 0.02;
        p.r *= 0.985;
        if (p.a <= 0) return;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(p.r, 0.1), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(157, 0, 255, ${p.a})`;
        ctx.fill();
      });
      particles = particles.filter((p) => p.a > 0);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hidden lg:block fixed inset-0 z-[150] pointer-events-none"
      data-testid="paint-trail"
    />
  );
}
