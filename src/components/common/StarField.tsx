"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

interface Star {
  x: number; y: number; r: number;
  opacity: number; speed: number;
  twinkle: number; offset: number;
  vx: number; vy: number;
}

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const mouse = useRef({ x: -9999, y: -9999 });
  const stars = useRef<Star[]>([]);
  const raf   = useRef(0);
  const t     = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = document.body.scrollHeight || window.innerHeight;
      init();
    };

    const init = () => {
      const n = Math.min(Math.floor((canvas.width * canvas.height) / 10000), 180);
      stars.current = Array.from({ length: n }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.2,
        opacity: Math.random() * 0.5 + 0.15,
        speed: Math.random() * 0.012 + 0.004,
        twinkle: Math.random() * 0.018 + 0.004,
        offset: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 0.06,
        vy: (Math.random() - 0.5) * 0.06,
      }));
    };

    const onMouse = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY + window.scrollY };
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t.current++;
      const rgb = isDark ? "200,220,255" : "125,211,252";

      for (const s of stars.current) {
        const dx = mouse.current.x - s.x;
        const dy = mouse.current.y - s.y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 180) { s.vx += (dx / d) * 0.003; s.vy += (dy / d) * 0.003; }
        s.vx *= 0.97; s.vy *= 0.97;
        s.x  += s.vx;  s.y  += s.vy;
        if (s.x < 0) s.x = canvas.width;
        if (s.x > canvas.width)  s.x = 0;
        if (s.y < 0) s.y = canvas.height;
        if (s.y > canvas.height) s.y = 0;

        const tw = s.opacity * (0.45 + 0.55 * Math.sin(t.current * s.twinkle + s.offset));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb},${tw})`;
        ctx.fill();
        if (s.r > 1.0) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb},${tw * 0.1})`;
          ctx.fill();
        }
      }
      raf.current = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse);
    raf.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0, opacity: isDark ? 0.85 : 0.45 }}
    />
  );
}
