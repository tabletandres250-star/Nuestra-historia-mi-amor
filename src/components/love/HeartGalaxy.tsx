import { useEffect, useRef } from "react";

type Particle = {
  heart: boolean;
  x: number;
  y: number;
  z: number;
  radius: number;
  angle: number;
  speed: number;
  size: number;
  alpha: number;
  tone: number;
  twinkle: number;
  phase: number;
};

function buildParticles(heartCount: number, dustCount: number): Particle[] {
  const out: Particle[] = [];
  for (let i = 0; i < heartCount; i++) {
    // Pick points evenly along the outline; the raw curve bunches them on the center line.
    let t = 0;
    for (let tries = 0; tries < 40; tries++) {
      t = Math.random() * Math.PI * 2;
      const dx = 48 * Math.sin(t) * Math.sin(t) * Math.cos(t);
      const dy = -13 * Math.sin(t) + 10 * Math.sin(2 * t) + 6 * Math.sin(3 * t) + 4 * Math.sin(4 * t);
      if (Math.random() * 30 < Math.hypot(dx, dy)) break;
    }
    // Bias towards the outline so the heart shape reads clearly.
    const fill = Math.random() < 0.6 ? 0.9 + Math.random() * 0.1 : Math.pow(Math.random(), 0.45);
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    const puff = Math.sqrt(Math.max(0, 1 - fill * fill));
    out.push({
      heart: true,
      x: hx * fill,
      y: (hy + 2.5) * fill,
      z: (Math.random() - 0.5) * 14 * (0.25 + puff),
      radius: 0,
      angle: 0,
      speed: 0,
      size: 1 + Math.random() * 2.2,
      alpha: 0.5 + Math.random() * 0.5,
      tone: Math.random() < 0.5 ? 1 : Math.random() < 0.6 ? 0 : 2,
      twinkle: 0.6 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
    });
  }
  for (let i = 0; i < dustCount; i++) {
    out.push({
      heart: false,
      x: 0,
      y: (Math.random() - 0.5) * 5,
      z: 0,
      radius: 21 + Math.pow(Math.random(), 1.6) * 34,
      angle: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 1.2,
      size: 0.6 + Math.random() * 1.5,
      alpha: 0.15 + Math.random() * 0.55,
      tone: Math.random() < 0.55 ? 2 : Math.random() < 0.5 ? 0 : 1,
      twinkle: 0.4 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
    });
  }
  // Grouping by color keeps the canvas from switching fill style on every dot.
  return out.sort((a, b) => a.tone - b.tone);
}

/** A glowing heart made of particles, wrapped in a slowly turning ring of stardust. */
export function HeartGalaxy({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(document.documentElement);
    const tones = ["--pink", "--primary", "--violet"].map(
      (name) => css.getPropertyValue(name).trim() || "white",
    );
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 640;
    const particles = buildParticles(small ? 2600 : 4200, small ? 420 : 800);

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let tiltX = 0;
    let tiltY = 0;
    let targetX = 0;
    let targetY = 0;

    const draw = (ms: number) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      tiltX += (targetX - tiltX) * 0.04;
      tiltY += (targetY - tiltY) * 0.04;

      const unit = Math.min(w, h * 0.56, 640) / 37;
      const cx = w / 2;
      const cy = h * 0.35;
      const beat = 1 + 0.07 * Math.pow(Math.max(0, Math.sin(t * 2.6)), 8);
      const rotY = Math.sin(t * 0.45) * 0.5 + tiltX;
      const rotX = 0.12 + tiltY;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      let tone = -1;

      for (const p of particles) {
        let x: number;
        let y: number;
        let z: number;
        if (p.heart) {
          x = p.x * beat;
          y = p.y * beat;
          z = p.z * beat;
        } else {
          const a = p.angle + t * 0.07 * p.speed;
          x = Math.cos(a) * p.radius;
          z = Math.sin(a) * p.radius;
          y = p.y + x * 0.3;
        }
        const x1 = x * cosY + z * sinY;
        const z1 = -x * sinY + z * cosY;
        const y1 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const depth = 80 / (80 + z2);
        if (depth <= 0) continue;
        const sx = cx + x1 * unit * depth;
        const sy = cy - y1 * unit * depth;
        if (sx < -4 || sx > w + 4 || sy < -4 || sy > h + 4) continue;

        if (p.tone !== tone) {
          tone = p.tone;
          ctx.fillStyle = tones[tone] ?? "white";
        }
        const twinkle = 0.55 + 0.45 * Math.sin(t * p.twinkle + p.phase);
        ctx.globalAlpha = Math.min(1, p.alpha * twinkle * depth);
        const s = p.size * depth;
        if (s < 1.7) {
          ctx.fillRect(sx - s / 2, sy - s / 2, s, s);
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, s / 2, 0, Math.PI * 2);
          ctx.fill();
          if (p.heart && s > 2.4) {
            // A faint halo around the brightest dots gives the heart its glow.
            ctx.globalAlpha *= 0.16;
            ctx.beginPath();
            ctx.arc(sx, sy, s * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (ms: number) => {
      draw(ms);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw(0);
    };

    const onPointer = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.3;
    };

    const sizeWatcher = new ResizeObserver(resize);
    sizeWatcher.observe(canvas);
    // Stop drawing while the heart is scrolled away, to save battery.
    const viewWatcher = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) start();
      else stop();
    });
    viewWatcher.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    resize();

    return () => {
      stop();
      sizeWatcher.disconnect();
      viewWatcher.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}