"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/common/SectionWrapper";
import SectionHeading from "@/components/common/SectionHeading";
import { letterText } from "@/data/content";

export default function LetterSection() {
  const paragraphs = letterText.split("\n").filter(Boolean);

  return (
    <SectionWrapper id="letter" className="py-28 px-6" style={{ background: "var(--bg-section-alt)" }}>
      <div className="max-w-2xl mx-auto">
        <SectionHeading
          label="From the Heart"
          title="A Letter For You"
          subtitle="Written with love, for the person who deserves every word."
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-card)",
            backdropFilter: "blur(24px)",
            boxShadow: "var(--shadow-luxury)",
          }}
        >
          {/* Top shimmer border */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-px"
            animate={{ opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--accent-primary), var(--accent-gold), var(--accent-lavender), var(--accent-primary), transparent)",
            }}
          />

          {/* Letter header */}
          <div
            className="px-8 py-5 flex items-center gap-3 border-b"
            style={{
              borderColor: "var(--border-subtle)",
              background: "rgba(125,211,252,0.03)",
            }}
          >
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-[0.22em]"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-body)" }}
              >
                A Letter To
              </p>
              <p
                className="text-base font-bold mt-0.5"
                style={{ fontFamily: "var(--font-display)", color: "var(--text-heading)" }}
              >
                Avinthika &nbsp;·&nbsp; AVI
              </p>
            </div>
            <div
              className="ml-auto text-xs italic"
              style={{ color: "var(--text-muted)", fontFamily: "var(--font-display)" }}
            >
              August 1, 2026
            </div>
          </div>

          {/* Letter body */}
          <div className="px-8 py-9 space-y-4">
            {paragraphs.map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.055, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="leading-[1.85]"
                style={{
                  whiteSpace: "pre-line",
                  fontFamily: idx === 0 || idx === paragraphs.length - 1
                    ? "var(--font-display)"
                    : "var(--font-body)",
                  color:
                    idx === 0
                      ? "var(--accent-primary)"
                      : idx === paragraphs.length - 1
                      ? "var(--text-muted)"
                      : "var(--text-secondary)",
                  fontSize: idx === paragraphs.length - 1 ? "0.875rem" : "0.95rem",
                  fontStyle: idx === 0 || idx === paragraphs.length - 1 ? "italic" : "normal",
                  fontWeight: idx === 0 ? 600 : 400,
                }}
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Footer */}
          <div
            className="px-8 py-4 border-t flex items-center justify-between"
            style={{
              borderColor: "var(--border-subtle)",
              background: "rgba(125,211,252,0.02)",
            }}
          >
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 h-1 rounded-full"
                  style={{ background: "var(--accent-primary)" }}
                  animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
                  transition={{ duration: 2, delay: i * 0.35, repeat: Infinity }}
                />
              ))}
            </div>
            <p
              className="text-xs italic"
              style={{ color: "var(--text-muted)", fontFamily: "var(--font-display)" }}
            >
              Written with love ✦
            </p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
