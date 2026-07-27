"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden py-20 px-6"
      style={{ background: "#040810" }}
    >
      {/* Ambient glow */}
      <motion.div
        animate={{ scale: [1, 1.25, 1], opacity: [0.15, 0.35, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 400, height: 300,
          top: "-10%", left: "25%",
          background: "radial-gradient(ellipse, rgba(125,211,252,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Top hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(125,211,252,0.20), rgba(248,213,107,0.15), rgba(125,211,252,0.20), transparent)",
        }}
      />

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Wordmark */}
          <p
            className="text-3xl md:text-4xl font-black tracking-tight mb-2"
            style={{
              fontFamily: "var(--font-display)",
              background: "linear-gradient(135deg, #7DD3FC, #F8D56B, #A78BFA)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Avinthika
          </p>
          <p
            className="text-xs tracking-[0.26em] uppercase mb-10"
            style={{ color: "rgba(125,211,252,0.35)", fontFamily: "var(--font-body)" }}
          >
            August 1, 2026 · 26 Years
          </p>

          {/* Divider */}
          <div
            className="mx-auto w-32 h-px mb-8"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(125,211,252,0.30), rgba(248,213,107,0.20), rgba(125,211,252,0.30), transparent)",
            }}
          />

          <p
            className="text-base mb-2 italic"
            style={{ fontFamily: "var(--font-display)", color: "rgba(186,230,253,0.70)" }}
          >
            Happy Birthday, Avinthika.
          </p>
          <p
            className="text-sm max-w-sm mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body)", color: "rgba(125,211,252,0.35)" }}
          >
            This website is just a small reflection of how large my love for you is. Thank you for being you.
          </p>

          {/* Made with */}
          <div
            className="mt-10 pt-6 flex items-center justify-center gap-1.5 text-xs"
            style={{
              borderTop: "1px solid rgba(125,211,252,0.06)",
              fontFamily: "var(--font-body)",
              color: "rgba(125,211,252,0.25)",
            }}
          >
            <span>Made with love by your brother</span>
            <span style={{ color: "rgba(125,211,252,0.40)" }}>·</span>
            <span>Project Aura</span>
            <span style={{ color: "rgba(125,211,252,0.40)" }}>·</span>
            <span>2026</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
