"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { motion } from "framer-motion";

interface Particle {
  id: number; x: number; size: number;
  delay: number; duration: number;
  rotation: number; driftX: number;
  color: string; fallDist: number;
}

const COLORS = [
  "#7DD3FC","#38BDF8","#A78BFA","#F9A8D4",
  "#F8D56B","#6EE7B7","#FDE68A","#BAE6FD",
];

function makeParticles(n: number): Particle[] {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: Math.random() * 8 + 4,
    delay: Math.random() * 3,
    duration: Math.random() * 3 + 3,
    rotation: Math.random() * 720,
    driftX: (Math.random() - 0.5) * 200,
    color: COLORS[i % COLORS.length],
    fallDist: 900,
  }));
}

export default function ConfettiSection() {
  const [triggered, setTriggered] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const particles  = useMemo(() => makeParticles(60), []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting && !triggered) setTriggered(true); },
      { threshold: 0.25 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, [triggered]);

  return (
    <section
      id="celebration"
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: "#070B18" }}
    >
      {/* Ambient */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.65, 0.3] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500, height: 400,
          top: "5%", left: "15%",
          background: "radial-gradient(ellipse, rgba(125,211,252,0.09) 0%, transparent 70%)",
          filter: "blur(32px)",
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 380, height: 380,
          bottom: "10%", right: "10%",
          background: "radial-gradient(ellipse, rgba(167,139,250,0.07) 0%, transparent 70%)",
          filter: "blur(32px)",
        }}
      />

      {/* Confetti */}
      {triggered && particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute pointer-events-none rounded-sm"
          style={{ left: `${p.x}%`, top: -20, width: p.size, height: p.size, background: p.color, opacity: 0.85 }}
          initial={{ y: -20, rotate: 0, opacity: 0.9 }}
          animate={{ y: p.fallDist, rotate: p.rotation, x: p.driftX, opacity: [0.9, 0.9, 0] }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
        />
      ))}

      {/* Floating lights ascending */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${10 + i * 16}%`,
              bottom: -8,
              background: COLORS[i % COLORS.length],
              boxShadow: `0 0 8px ${COLORS[i % COLORS.length]}`,
            }}
            animate={triggered ? { y: [0, -800], opacity: [0.8, 0.8, 0] } : {}}
            transition={{ duration: 5 + i * 0.7, delay: i * 0.5 + 0.5, ease: "easeOut" }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Eyebrow */}
          <motion.p
            className="text-xs tracking-[0.28em] uppercase mb-6"
            style={{ color: "rgba(125,211,252,0.55)", fontFamily: "var(--font-body)" }}
          >
            The Celebration
          </motion.p>

          <h2
            className="text-5xl md:text-7xl font-black leading-tight mb-6"
            style={{ fontFamily: "var(--font-display)", color: "#F8FAFC" }}
          >
            Happy Birthday
            <br />
            <span
              style={{
                background:
                  "linear-gradient(135deg, #7DD3FC 0%, #F8D56B 40%, #A78BFA 70%, #7DD3FC 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              AVI
            </span>
          </h2>

          <p
            className="text-base md:text-lg max-w-md mx-auto leading-relaxed mb-10 italic"
            style={{ fontFamily: "var(--font-display)", color: "rgba(186,230,253,0.65)" }}
          >
            26 years of grace, warmth, and wonder.
            <br />
            Here&apos;s to you — forever and always.
          </p>

          {/* Ornamental divider */}
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12" style={{ background: "linear-gradient(90deg, transparent, rgba(125,211,252,0.4))" }} />
            <span style={{ color: "rgba(248,213,107,0.6)", fontSize: 12 }}>✦</span>
            <div className="h-px w-6"  style={{ background: "linear-gradient(90deg, rgba(248,213,107,0.5), rgba(167,139,250,0.4))" }} />
            <span style={{ color: "rgba(248,213,107,0.6)", fontSize: 12 }}>✦</span>
            <div className="h-px w-12" style={{ background: "linear-gradient(90deg, rgba(125,211,252,0.4), transparent)" }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
