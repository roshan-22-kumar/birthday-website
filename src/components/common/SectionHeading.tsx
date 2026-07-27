"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  emoji?: string; // kept for backwards compat, ignored visually
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-16 ${isCenter ? "text-center" : "text-left"}`}
    >
      {label && (
        <p
          className="text-xs font-semibold tracking-[0.25em] uppercase mb-4"
          style={{ color: "var(--accent-primary)", fontFamily: "var(--font-body)" }}
        >
          {label}
        </p>
      )}
      <h2
        className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight"
        style={{ fontFamily: "var(--font-display)", color: "var(--text-heading)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base md:text-lg leading-relaxed ${isCenter ? "max-w-xl mx-auto" : "max-w-lg"}`}
          style={{ fontFamily: "var(--font-body)", color: "var(--text-tertiary)" }}
        >
          {subtitle}
        </p>
      )}
      {/* Elegant divider */}
      <div className={`mt-8 flex items-center gap-3 ${isCenter ? "justify-center" : ""}`}>
        <div
          className="h-px w-12"
          style={{ background: "linear-gradient(90deg, transparent, var(--accent-primary))" }}
        />
        <div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: "var(--accent-gold)" }}
        />
        <div
          className="h-px w-6"
          style={{ background: `linear-gradient(90deg, var(--accent-gold), var(--accent-primary))` }}
        />
        <div
          className="w-1 h-1 rounded-full"
          style={{ background: "var(--accent-lavender)" }}
        />
        <div
          className="h-px w-12"
          style={{ background: "linear-gradient(90deg, var(--accent-primary), transparent)" }}
        />
      </div>
    </motion.div>
  );
}
