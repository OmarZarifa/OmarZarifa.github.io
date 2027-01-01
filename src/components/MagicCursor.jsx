import { useEffect, useRef } from 'react';

const DARK_COLORS = [
  '#2DD4BF', // emerald-teal
  '#38BDF8', // sky-cyan
  '#FBBF24', // warm gold
  '#FDE047', // starlight yellow
  '#F472B6', // soft rose
  '#A78BFA', // soft violet
];

const LIGHT_COLORS = [
  '#0D9488', // deep teal
  '#0284C7', // deep sky
  '#D97706', // rich gold
  '#EAB308', // vivid yellow
  '#DB2777', // rose
  '#7C3AED', // violet
];

const MAX_PARTICLES = 90;

function drawStar(ctx, x, y, outerRadius, innerRadius, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const outerAngle = (i * Math.PI) / 2;
    const innerAngle = outerAngle + Math.PI / 4;
    const ox = Math.cos(outerAngle) * outerRadius;
    const oy = Math.sin(outerAngle) * outerRadius;
    const ix = Math.cos(innerAngle) * innerRadius;
    const iy = Math.sin(innerAngle) * innerRadius;
    if (i === 0) {
      ctx.moveTo(ox, oy);
    } else {
      ctx.lineTo(ox, oy);
    }
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function MagicCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !hasFinePointer) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let particles = [];
    let rafId = null;
    let lastX = null;
    let lastY = null;
    let lastTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getPalette = () =>
      document.documentElement.getAttribute('data-theme') === 'light'
        ? LIGHT_COLORS
        : DARK_COLORS;

    const spawnParticle = (x, y, isBurst = false) => {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }
      const palette = getPalette();
      const color = palette[Math.floor(Math.random() * palette.length)];
      const angle = Math.random() * Math.PI * 2;
      const speed = isBurst ? 45 + Math.random() * 95 : 14 + Math.random() * 38;
      const isStar = Math.random() < (isBurst ? 0.8 : 0.62);

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isBurst ? 18 : 8),
        size: isStar ? 5 + Math.random() * 5.5 : 2 + Math.random() * 2.5,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 3.8,
        life: 0,
        maxLife: 0.62 + Math.random() * 0.36,
        color,
        isStar,
      });
    };

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const next = [];
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) continue;

        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 42 * dt; // subtle gravity
        p.vx *= 0.985;
        p.rotation += p.rotationSpeed * dt;

        const progress = p.life / p.maxLife;
        const alpha = 1 - progress * progress;
        const scale = 1 - progress * 0.45;
        const radius = p.size * scale;

        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = p.color;

        if (p.isStar) {
          drawStar(ctx, p.x, p.y, radius, radius * 0.34, p.rotation);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        next.push(p);
      }

      ctx.globalAlpha = 1;
      particles = next;

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handleMouseMove = (e) => {
      if (lastX !== null && lastY !== null) {
        const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
        if (dist < 5) return;
      }
      lastX = e.clientX;
      lastY = e.clientY;

      const count = Math.random() < 0.45 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        spawnParticle(
          e.clientX + (Math.random() - 0.5) * 6,
          e.clientY + (Math.random() - 0.5) * 6
        );
      }
      startLoop();
    };

    const handleMouseDown = (e) => {
      for (let i = 0; i < 9; i++) {
        spawnParticle(e.clientX, e.clientY, true);
      }
      startLoop();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
}
