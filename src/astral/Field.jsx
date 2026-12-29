import React, { useEffect, useRef } from 'react';

// One particle cloud behind the whole page that reshapes itself in 3D for each section
const N = 2600, rnd = i => ((Math.sin(i * 91.7) * 43758.5) % 1 + 1) % 1;
const SHAPES = {
  about: i => { const y = 1 - (2 * i) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r]; },
  work: i => { const x = (i % 65) / 32 - 1, z = Math.floor(i / 65) / 20 - 1; return [x * 1.9, 0.55 + Math.sin(x * 5 + z * 4) * 0.14, z * 1.3]; },
  skills: i => { const t = i / N, a = t * 22 + (i % 2) * Math.PI; return [Math.cos(a) * 0.55, t * 2.6 - 1.3, Math.sin(a) * 0.55]; },
  journey: i => { const t = rnd(i), a = t * 14 + (i % 3) * 2.09; return [Math.cos(a) * t * 1.6, (rnd(i + 5) - 0.5) * 0.15, Math.sin(a) * t * 1.6]; },
  services: i => { const a = i * 2.39996, b = rnd(i) * 6.283, r = 1 + Math.cos(b) * 0.33; return [Math.cos(a) * r, Math.sin(b) * 0.33, Math.sin(a) * r]; },
  contact: i => { const r = 0.25 + rnd(i) * 1.6, a = rnd(i + 2) * 6.283; return [Math.cos(a) * r, Math.sin(a) * r, (rnd(i + 9) - 0.5) * 2]; },
};

export default function Field() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const names = Object.keys(SHAPES), targets = names.map(n => Array.from({ length: N }, (_, i) => SHAPES[n](i)));
    const pts = targets[0].map(p => [...p]);
    let w, h, id, mx = 0, my = 0;
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    const move = e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const draw = ms => {
      const t = calm ? 0 : ms / 1000;
      let cur = 0;
      names.forEach((n, i) => { if (document.getElementById(n)?.getBoundingClientRect().top < h * 0.6) cur = i; });
      c.style.opacity = Math.min(1, Math.max(0, (scrollY - h * 0.3) / (h * 0.5)));
      x.clearRect(0, 0, w, h);
      const ay = t * 0.12 + mx * 0.8, ax = 0.35 + my * 0.5, s = Math.min(w * 0.3, h * 0.52);
      const cx = w / 2;
      for (let i = 0; i < N; i++) {
        const p = pts[i], g = targets[cur][i];
        for (let k = 0; k < 3; k++) p[k] += (g[k] - p[k]) * (calm ? 1 : 0.025 + rnd(i) * 0.03);
        const X = p[0] * Math.cos(ay) - p[2] * Math.sin(ay), Z = p[0] * Math.sin(ay) + p[2] * Math.cos(ay);
        const Y = p[1] * Math.cos(ax) - Z * Math.sin(ax), D = p[1] * Math.sin(ax) + Z * Math.cos(ax);
        const q = 3 / (3 + D), d = q * q * 1.5;
        x.globalAlpha = Math.max(0.08, Math.min(0.85, q - 0.4));
        x.fillStyle = i % 29 === 0 ? '#ffc99a' : i % 3 ? '#6fa8f0' : '#dcebff';
        x.fillRect(cx + X * s * q, h / 2 + Y * s * q, d, d);
      }
      id = requestAnimationFrame(draw);
    };
    size(); id = requestAnimationFrame(draw);
    addEventListener('resize', size); addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(id); removeEventListener('resize', size); removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
