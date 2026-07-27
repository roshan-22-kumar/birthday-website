"use client";

import { motion } from "framer-motion";
import { useCountdown } from "@/hooks/useCountdown";
import SectionWrapper from "@/components/common/SectionWrapper";

function Unit({ value, label, idx }: { value: number; label: string; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 + idx * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center gap-3"
    >
      <div
        className="relative w-20 h-20 md:w-28 md:h-28 rounded-2xl flex items-center justify-center overflow-hidden"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-card)",
          backdropFilter: "blur(20px)",
          boxShadow: "var(--shadow-card), var(--shadow-inset)",
        }}
      >
        {/* Inner accent glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ background: "radial-gradient(ellipse at center, var(--accent-glow) 0%, transparent 70%)" }}
        />
        <motion.span
          key={value}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 text-3xl md:text-5xl font-black tabular-nums"
          style={{
            fontFamily: "var(--font-display)",
            background: "linear-gradient(180deg, var(--text-heading), var(--accent-primary))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {String(value).padStart(2, "0")}
        </motion.span>
      </div>
      <span
        className="text-xs font-medium uppercase tracking-[0.2em]"
        style={{ color: "var(--text-muted)", fontFamily: "var(--font-body)" }}
      >
        {label}
      </span>
    </motion.div>
  );
}

const SEP = () => (
  <div
    className="text-2xl font-thin mt-6 md:mt-8 select-none"
    style={{ color: "var(--accent-primary)", opacity: 0.4 }}
  >
    :
  </div>
);

export default function CountdownSection() {
  const { days, hours, minutes, seconds, isBirthday } = useCountdown();

  return (
    <SectionWrapper
      id="countdown"
      className="py-28 px-6"
      style={{ background: "var(--bg-section-alt)" }}
    >
      <div className="max-w-3xl mx-auto text-center">

        {isBirthday ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              className="text-5xl md:text-7xl font-black mb-4"
              style={{
                fontFamily: "var(--font-display)",
                background: "linear-gradient(135deg, #7DD3FC, #F8D56B, #A78BFA)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Happy 26th Birthday!
            </h2>
            <p style={{ fontFamily: "var(--font-body)", color: "var(--text-secondary)" }}>
              The world is celebrating you today, AVI.
            </p>
          </motion.div>
        ) : (
          <>
            {/* Label */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs tracking-[0.26em] uppercase mb-5"
              style={{ color: "var(--accent-primary)", fontFamily: "var(--font-body)" }}
            >
              Counting Down
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl md:text-5xl font-bold mb-3"
              style={{ fontFamily: "var(--font-display)", color: "var(--text-heading)" }}
            >
              AVI&apos;s Birthday is Coming
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-sm mb-14 italic"
              style={{ fontFamily: "var(--font-display)", color: "var(--text-muted)" }}
            >
              August 1 — the most beautiful day of the year
            </motion.p>

            {/* Clock */}
            <div className="flex items-start justify-center gap-3 md:gap-6">
              <Unit value={days}    label="Days"    idx={0} />
              <SEP />
              <Unit value={hours}   label="Hours"   idx={1} />
              <SEP />
              <Unit value={minutes} label="Minutes" idx={2} />
              <SEP />
              <Unit value={seconds} label="Seconds" idx={3} />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-12 text-sm italic"
              style={{ fontFamily: "var(--font-display)", color: "var(--text-muted)" }}
            >
              &ldquo;Every second that passes is one step closer to celebrating you.&rdquo;
            </motion.p>
          </>
        )}
      </div>
    </SectionWrapper>
  );
}
