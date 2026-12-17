"use client";
import { useEffect, useRef } from "react";

const TAU = Math.PI * 2;
const BUCKETS = 10;

/**
 * Interactive particle sphere (canvas 2D): ~1,300 points on a Fibonacci sphere that rotate,
 * breathe, tilt toward the cursor and part around it, with two orbiting rings and satellites.
 * Pauses off-screen; draws a single still frame for reduced motion.
 */
export default function ParticleOrb({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const N = window.innerWidth < 768 ? 720 : 1300;

    // unit sphere points
    const P = new Float32Array(N * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      P[i * 3] = Math.cos(golden * i) * r;
      P[i * 3 + 1] = y;
      P[i * 3 + 2] = Math.sin(golden * i) * r;
    }
    const PX = new Float32Array(N);
    const PY = new Float32Array(N);
    const PB = new Uint8Array(N);

    const rings = [
      { tilt: 1.15, yaw: 0.5, r: 1.34, speed: 0.55, phase: 0 },
      { tilt: -0.8, yaw: -0.9, r: 1.55, speed: -0.38, phase: 2.2 },
    ];
    const K = 160;

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let rotY = 0.6;
    let rotX = 0.28;
    let tgtX = 0.28;
    let tgtYo = 0;
    let curYo = 0;
    const ptr = { x: -9999, y: -9999, on: false };

    const project = (x: number, y: number, z: number, cY: number, sY: number, cX: number, sX: number) => {
      const x1 = x * cY - z * sY;
      const z1 = x * sY + z * cY;
      const y1 = y * cX - z1 * sX;
      const z2 = y * sX + z1 * cX;
      return [x1, y1, z2] as const;
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h * 0.47;
      const R = Math.min(w, h) * (w < 640 ? 0.36 : 0.31) * (1 + Math.sin(t * 0.0009) * 0.015);

      curYo += (tgtYo - curYo) * 0.045;
      rotX += (tgtX - rotX) * 0.045;
      const ry = rotY + curYo;
      const cY = Math.cos(ry);
      const sY = Math.sin(ry);
      const cX = Math.cos(rotX);
      const sX = Math.sin(rotX);
      const repel = R * 0.5;
      const repel2 = repel * repel;

      for (let i = 0; i < N; i++) {
        const x = P[i * 3];
        const y = P[i * 3 + 1];
        const z = P[i * 3 + 2];
        // rotate (inlined: this loop runs ~1,300 times per frame)
        const x1 = x * cY - z * sY;
        const zr = x * sY + z * cY;
        const y1 = y * cX - zr * sX;
        const z2 = y * sX + zr * cX;
        const wob = 1 + 0.045 * Math.sin(t * 0.0017 + y * 5 + x * 3);
        const persp = 1 + z2 * 0.2;
        let px = cx + x1 * R * wob * persp;
        let py = cy + y1 * R * wob * persp;
        let depth = (z2 + 1) / 2;
        if (ptr.on) {
          const dx = px - ptr.x;
          const dy = py - ptr.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < repel2) {
            const d = Math.sqrt(d2) || 1;
            const f = 1 - d / repel;
            const push = f * f * R * 0.26;
            px += (dx / d) * push;
            py += (dy / d) * push;
            depth = Math.min(1, depth + f * 0.45);
          }
        }
        PX[i] = px;
        PY[i] = py;
        PB[i] = Math.min(BUCKETS - 1, Math.floor(depth * BUCKETS));
      }

      // rings: sample once, draw back halves first and front halves last
      const ringPts = rings.map((ring) => {
        const pts: { x: number; y: number; z: number }[] = [];
        const cT = Math.cos(ring.tilt);
        const sT = Math.sin(ring.tilt);
        const cW = Math.cos(ring.yaw);
        const sW = Math.sin(ring.yaw);
        for (let k = 0; k <= K; k++) {
          const a = (k / K) * TAU;
          let x = Math.cos(a) * ring.r;
          let y = 0;
          let z = Math.sin(a) * ring.r;
          // tilt around X, then yaw around Y
          const y2 = y * cT - z * sT;
          const z2 = y * sT + z * cT;
          y = y2;
          z = z2;
          const x3 = x * cW - z * sW;
          const z3 = x * sW + z * cW;
          x = x3;
          z = z3;
          const [px, py, pz] = project(x, y, z, cY, sY, cX, sX);
          pts.push({ x: cx + px * R, y: cy + py * R, z: pz });
        }
        return pts;
      });

      const drawRings = (front: boolean) => {
        ctx.lineWidth = 1;
        ringPts.forEach((pts) => {
          ctx.beginPath();
          let pen = false;
          for (let k = 0; k < pts.length; k++) {
            const p = pts[k];
            const isFront = p.z >= 0;
            if (isFront === front) {
              if (!pen) ctx.moveTo(p.x, p.y);
              else ctx.lineTo(p.x, p.y);
              pen = true;
            } else pen = false;
          }
          ctx.strokeStyle = front ? "rgba(0,252,196,0.38)" : "rgba(0,252,196,0.1)";
          ctx.stroke();
        });
      };

      const drawSatellites = (front: boolean) => {
        rings.forEach((ring, ri) => {
          const pts = ringPts[ri];
          const a = (((t * 0.00025 * ring.speed + ring.phase) % TAU) + TAU) % TAU;
          const p = pts[Math.round((a / TAU) * K)];
          if (!p || p.z >= 0 !== front) return;
          ctx.save();
          ctx.shadowColor = "rgba(0,252,196,0.9)";
          ctx.shadowBlur = 18;
          ctx.fillStyle = front ? "#b9fff0" : "rgba(0,252,196,0.45)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, front ? 3.6 : 2.4, 0, TAU);
          ctx.fill();
          ctx.restore();
        });
      };

      drawRings(false);
      drawSatellites(false);

      for (let b = 0; b < BUCKETS; b++) {
        const k = b / (BUCKETS - 1);
        const alpha = 0.07 + Math.pow(k, 1.5) * 0.93;
        const size = 0.55 + k * 1.6;
        ctx.fillStyle = k > 0.45 ? `rgba(0,252,196,${alpha.toFixed(3)})` : `rgba(0,170,138,${alpha.toFixed(3)})`;
        ctx.beginPath();
        for (let i = 0; i < N; i++) {
          if (PB[i] !== b) continue;
          ctx.moveTo(PX[i] + size, PY[i]);
          ctx.arc(PX[i], PY[i], size, 0, TAU);
        }
        ctx.fill();
      }

      drawRings(true);
      drawSatellites(true);
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce || !raf) draw(performance.now());
    };

    const loop = (t: number) => {
      const dt = Math.min(64, t - (last || t));
      last = t;
      rotY += dt * 0.00016;
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (reduce || raf) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      tgtYo = (e.clientX / window.innerWidth - 0.5) * 0.9;
      tgtX = 0.28 + (e.clientY / window.innerHeight - 0.5) * 0.5;
      if (!finePointer) return;
      const r = canvas.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
      ptr.on = ptr.x >= 0 && ptr.y >= 0 && ptr.x <= r.width && ptr.y <= r.height;
    };
    const onLeave = () => {
      ptr.on = false;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0 });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    resize();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={`block h-full w-full ${className}`} aria-hidden="true" />;
}
