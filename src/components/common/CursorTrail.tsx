"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

interface Particle {
  x: number; y: number;
  life: number; alpha: number;
  r: number; hue: number;
}

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const pts  = useRef<Particle[]>([]);
  const raf  = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const onMove = (e: MouseEvent) => {
      for (let i = 0; i < 3; i++) {
        pts.current.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          life: 1,
          alpha: 0.8 + Math.random() * 0.2,
          r: Math.random() * 2.5 + 1,
          hue: isDark ? 200 + Math.random() * 40 : 195 + Math.random() * 25,
        });
      }
      if (pts.current.length > 150) pts.current.splice(0, pts.current.length - 150);
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.current = pts.current.filter(p => p.alpha > 0.01);

      for (const p of pts.current) {
        p.life  -= 0.028;
        p.alpha  = Math.max(0, p.life * 0.9);
        p.y     -= 0.5;
        p.x     += (Math.random() - 0.5) * 0.3;
        p.r     *= 0.975;

        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0, p.r), 0, Math.PI * 2);
        if (isDark) {
          ctx.fillStyle  = `hsla(${p.hue},80%,75%,${p.alpha})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = `hsla(${p.hue},90%,80%,${p.alpha * 0.5})`;
        } else {
          ctx.fillStyle  = `hsla(${p.hue},85%,62%,${p.alpha})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = `hsla(${p.hue},90%,70%,${p.alpha * 0.4})`;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      raf.current = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    raf.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9999 }}
    />
  );
}
