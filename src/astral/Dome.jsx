import React, { useEffect, useRef } from 'react';

// A slowly turning dome of particles that sweeps in from the left, crowned by a star
export default function Dome() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const colors = ['#fff8ea', '#e6cf9f', '#c2a15f', '#7d6a45', '#ffffff'];
    let w, h, R, id, start;
    const dots = Array.from({ length: 9000 }, (_, i) => ({
      u: Math.random(), d: Math.random() ** 2.1, s: Math.random() ** 3 * 2.2 + 0.5,
      col: Math.random() < 0.04 ? 4 : Math.floor(Math.random() * 4), p: Math.random() * 6.28, big: i % 90 === 0,
    }));
    const glow = col => {
      const g = document.createElement('canvas'); g.width = g.height = 32;
      const k = g.getContext('2d'), r = k.createRadialGradient(16, 16, 0, 16, 16, 16);
      r.addColorStop(0, '#fff'); r.addColorStop(0.15, col); r.addColorStop(1, 'transparent');
      k.fillStyle = r; k.fillRect(0, 0, 32, 32); return g;
    };
    const sprites = colors.map(glow);
    const size = () => {
      const q = Math.min(devicePixelRatio, 2);
      w = c.offsetWidth; h = c.offsetHeight; c.width = w * q; c.height = h * q; x.setTransform(q, 0, 0, q, 0, 0);
      R = Math.max(w * 0.8, 520);
    };
    const draw = now => {
      start ??= now;
      const t = calm ? 10 : Math.max(0, (now - start) / 1000 - 2.2);
      const sweep = 1 - (1 - Math.min(1, t / 3.2)) ** 3;
      const top = h * 0.2, cx = w / 2, cy = top + R, span = Math.asin(Math.min(1, (w * 0.62) / R));
      x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h);
      x.globalCompositeOperation = 'lighter';
      for (const p of dots) {
        const u = (p.u + (calm ? 0 : t * 0.006 * (1 - p.d * 0.6))) % 1;
        if (u > sweep) continue;
        const a = (u * 2 - 1) * span, r = R - p.d * h * 0.34 + Math.sin(p.p * 7) * 7;
        const px = cx + Math.sin(a) * r, py = cy - Math.cos(a) * r;
        const edge = Math.min(1, u * 7, (1 - u) * 7, (sweep - u) * 6 + (sweep === 1 ? 1 : 0));
        x.globalAlpha = Math.max(0, edge * (1 - p.d * 0.75) * (0.75 + 0.25 * Math.sin(t * 2 + p.p)));
        if (p.big) { const s = 8 + p.s * 7; x.drawImage(sprites[p.col], px - s / 2, py - s / 2, s, s); }
        else { x.fillStyle = colors[p.col]; x.fillRect(px, py, p.s, p.s); }
      }
      const f = Math.min(1, Math.max(0, (t - 1.8) / 1.4)) * (0.92 + 0.08 * Math.sin(t * 3));
      if (f > 0) {
        x.globalAlpha = f;
        x.drawImage(sprites[1], cx - 75, top - 75, 150, 150);
        x.drawImage(sprites[1], cx - 110 * f, top - 3, 220 * f, 6);
        x.drawImage(sprites[1], cx - 3, top - 80 * f, 6, 160 * f);
      }
      x.globalAlpha = 1;
      if (!calm) id = requestAnimationFrame(draw);
    };
    size(); id = requestAnimationFrame(draw);
    const resize = () => { size(); if (calm) id = requestAnimationFrame(draw); };
    addEventListener('resize', resize);
    return () => { cancelAnimationFrame(id); removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} className="dome" aria-hidden="true" />;
}
