"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";

/* ─── Stagger letter reveal ─────────────────────────────── */
function LetterReveal({
  text, delay = 0, className, style,
}: {
  text: string; delay?: number;
  className?: string; style?: React.CSSProperties;
}) {
  return (
    <span className={`inline-flex flex-wrap justify-center ${className ?? ""}`} style={style} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 48, rotateX: -80 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            delay: delay + i * 0.055,
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ display: "inline-block", whiteSpace: ch === " " ? "pre" : "normal" }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

/* ─── 3-D tilt portrait ─────────────────────────────────── */
function Portrait({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx  = useMotionValue(0);
  const my  = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 18 });
  const smy = useSpring(my, { stiffness: 120, damping: 18 });
  const rx  = useTransform(smy, [-0.5, 0.5], [12, -12]);
  const ry  = useTransform(smx, [-0.5, 0.5], [-12, 12]);

  const move  = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r  = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width  - 0.5);
    my.set((e.clientY - r.top)  / r.height - 0.5);
  };
  const leave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", perspective: 900 }}
      className="relative"
    >
      {/* Slow-spinning conic border */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-1.5 rounded-full pointer-events-none"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0%, #7DD3FC 15%, transparent 30%, #F8D56B 50%, transparent 65%, #A78BFA 80%, transparent 100%)",
          opacity: 0.5,
        }}
      />
      {/* Glow */}
      <motion.div
        animate={{ opacity: [0.35, 0.75, 0.35], scale: [0.98, 1.04, 0.98] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -inset-4 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(125,211,252,0.22) 0%, transparent 68%)",
          filter: "blur(12px)",
        }}
      />
      {/* Photo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.75, rotateY: -25 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ delay: 2.4, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-36 h-36 md:w-48 md:h-48 rounded-full overflow-hidden z-10"
        style={{
          boxShadow:
            "0 0 0 1px rgba(125,211,252,0.25), 0 0 0 6px rgba(7,11,24,1), 0 0 0 7px rgba(125,211,252,0.15), 0 28px 60px rgba(0,0,0,0.55)",
          transformStyle: "preserve-3d",
        }}
      >
        <Image
          src={src}
          alt="Avinthika – AVI"
          width={192}
          height={192}
          className="w-full h-full object-cover"
          priority
        />
      </motion.div>
    </motion.div>
  );
}

/* ─── Main ──────────────────────────────────────────────── */
export default function HeroSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
      style={{ background: "var(--bg-hero)" }}
    >
      {/* Layered depth blobs */}
      {[
        { color: "rgba(125,211,252,0.08)", w: 600, h: 500, top: "-8%",  left: "-8%",  dur: 16, delay: 0 },
        { color: "rgba(167,139,250,0.06)", w: 500, h: 500, top: "50%",  left: "65%",  dur: 20, delay: 5 },
        { color: "rgba(248,213,107,0.05)", w: 350, h: 350, top: "75%",  left: "5%",   dur: 24, delay: 8 },
      ].map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: b.w, height: b.h, top: b.top, left: b.left,
            background: `radial-gradient(ellipse, ${b.color} 0%, transparent 70%)`,
            filter: "blur(48px)",
          }}
          animate={{ x: [0, 30, -15, 0], y: [0, -20, 12, 0], scale: [1, 1.06, 0.97, 1] }}
          transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div
        className="relative z-10 flex flex-col items-center text-center w-full max-w-4xl mx-auto pt-24 pb-16"
        style={{ perspective: "1000px" }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 mb-10"
        >
          <div className="h-px w-8" style={{ background: "var(--accent-primary)", opacity: 0.5 }} />
          <span
            className="text-xs tracking-[0.26em] uppercase font-medium"
            style={{ color: "var(--accent-primary)", fontFamily: "var(--font-body)" }}
          >
            August 1 · 26th Birthday
          </span>
          <div className="h-px w-8" style={{ background: "var(--accent-primary)", opacity: 0.5 }} />
        </motion.div>

        {/* Portrait */}
        <div className="mb-12">
          <Portrait src="/images/birthdaygirl/avi-red-dress.jpg" />
        </div>

        {/* "Happy Birthday" */}
        <div style={{ perspective: "800px" }}>
          <h1
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05]"
            style={{ fontFamily: "var(--font-display)", color: "var(--text-heading)" }}
          >
            <LetterReveal text="Happy Birthday" delay={2.6} />
          </h1>
        </div>

        {/* "AVI" — large gradient */}
        <div className="mt-1" style={{ perspective: "800px" }}>
          <div className="text-7xl sm:text-9xl md:text-[10rem] font-black leading-none tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            <LetterReveal
              text="AVI"
              delay={3.05}
              style={{
                background: "linear-gradient(135deg, #7DD3FC 0%, #38BDF8 30%, #F8D56B 55%, #A78BFA 80%, #7DD3FC 100%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            />
          </div>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.8, duration: 1.0 }}
          className="mt-8 text-base md:text-lg leading-relaxed max-w-sm italic"
          style={{ fontFamily: "var(--font-display)", color: "var(--text-tertiary)" }}
        >
          Every year tells a story.
          <br />
          Today, we celebrate yours.
        </motion.p>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -3, scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => document.querySelector("#countdown")?.scrollIntoView({ behavior: "smooth" })}
          className="mt-10 relative px-9 py-3.5 rounded-full text-sm font-semibold overflow-hidden"
          style={{
            fontFamily: "var(--font-body)",
            letterSpacing: "0.08em",
            background: "linear-gradient(135deg, rgba(125,211,252,0.15), rgba(167,139,250,0.10))",
            border: "1px solid rgba(125,211,252,0.30)",
            color: "var(--text-heading)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 0 0 1px rgba(125,211,252,0.10) inset, 0 8px 32px rgba(125,211,252,0.12)",
          }}
        >
          <motion.span
            className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 50%, transparent 70%)" }}
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
          />
          <span className="relative z-10 tracking-widest uppercase text-xs">Begin the Journey</span>
        </motion.button>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8"
            style={{ background: "linear-gradient(180deg, var(--accent-primary), transparent)" }}
          />
          <span
            className="text-xs tracking-[0.2em] uppercase"
            style={{ color: "var(--text-muted)", fontFamily: "var(--font-body)" }}
          >
            scroll
          </span>
        </motion.div>
      </div>
    </section>
  );
}
