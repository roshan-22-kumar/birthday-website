"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/common/SectionWrapper";
import SectionHeading from "@/components/common/SectionHeading";
import { wishes } from "@/data/content";

export default function WishesSection() {
  return (
    <SectionWrapper id="wishes" className="py-28 px-6" style={{ background: "var(--bg-section-alt)" }}>
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          label="For You"
          title="Birthday Wishes"
          subtitle="Every wish whispered softly, meant entirely for you."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {wishes.map((wish, idx) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className="relative rounded-2xl p-6 overflow-hidden"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-card)",
                backdropFilter: "blur(20px)",
                boxShadow: "var(--shadow-card), var(--shadow-inset)",
              }}
            >
              {/* Animated shimmer top */}
              <motion.div
                className="absolute top-0 left-0 right-0 h-px"
                animate={{ opacity: [0.2, 0.7, 0.2] }}
                transition={{ duration: 3, delay: idx * 0.4, repeat: Infinity }}
                style={{
                  background:
                    "linear-gradient(90deg, transparent, var(--accent-primary), var(--accent-gold), var(--accent-primary), transparent)",
                }}
              />

              {/* Gold dot corner */}
              <motion.div
                className="absolute top-4 right-4 w-1 h-1 rounded-full"
                style={{ background: "var(--accent-gold)" }}
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.4, 0.8] }}
                transition={{ duration: 3, delay: idx * 0.5, repeat: Infinity }}
              />

              {/* Emoji */}
              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.5, delay: idx * 0.4, repeat: Infinity, ease: "easeInOut" }}
                className="block text-2xl mb-4"
              >
                {wish.emoji}
              </motion.span>

              <h3
                className="font-bold text-sm mb-2.5"
                style={{ fontFamily: "var(--font-display)", color: "var(--text-heading)" }}
              >
                {wish.title}
              </h3>
              <p
                className="text-xs leading-relaxed"
                style={{ fontFamily: "var(--font-body)", color: "var(--text-tertiary)" }}
              >
                {wish.message}
              </p>

              {/* Bottom glow */}
              <div
                className="absolute bottom-0 left-0 right-0 h-8 pointer-events-none"
                style={{
                  background: "linear-gradient(180deg, transparent, rgba(125,211,252,0.03))",
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Grand finale card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 relative rounded-3xl p-10 md:p-14 text-center overflow-hidden"
          style={{
            background: "linear-gradient(145deg, #070B18 0%, #0D1424 40%, #0F1635 70%, #070B18 100%)",
            border: "1px solid rgba(125,211,252,0.15)",
            boxShadow: "0 32px 100px rgba(0,0,0,0.60), 0 0 0 1px rgba(125,211,252,0.08) inset",
          }}
        >
          {/* Shimmer sweep */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 5, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
            style={{
              background:
                "linear-gradient(105deg, transparent 25%, rgba(125,211,252,0.06) 50%, transparent 75%)",
            }}
          />

          {/* Stars */}
          {["✦", "✧", "✦", "✧", "✦"].map((s, i) => (
            <motion.span
              key={i}
              className="absolute text-xs select-none pointer-events-none"
              style={{
                left: `${12 + i * 18}%`,
                top: i % 2 === 0 ? "18%" : "78%",
                color: i % 2 === 0 ? "rgba(125,211,252,0.35)" : "rgba(248,213,107,0.30)",
              }}
              animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.8, 1.3, 0.8] }}
              transition={{ duration: 2.5, delay: i * 0.7, repeat: Infinity }}
            >
              {s}
            </motion.span>
          ))}

          <h3
            className="text-3xl md:text-5xl font-black mb-4 relative z-10"
            style={{
              fontFamily: "var(--font-display)",
              background: "linear-gradient(135deg, #F8D56B, #FDE68A, #F8D56B)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Happy 26th Birthday, AVI
          </h3>
          <p
            className="text-sm md:text-base max-w-md mx-auto leading-relaxed relative z-10 italic"
            style={{ fontFamily: "var(--font-display)", color: "rgba(186,230,253,0.75)" }}
          >
            May this year be the most beautiful chapter of your life yet.
            You deserve nothing but the absolute best — always and forever.
          </p>

          {/* Divider line */}
          <div
            className="mx-auto w-24 h-px mt-8 relative z-10"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(248,213,107,0.5), transparent)",
            }}
          />

          <p
            className="mt-5 text-xs tracking-[0.22em] uppercase relative z-10"
            style={{ color: "rgba(125,211,252,0.45)", fontFamily: "var(--font-body)" }}
          >
            From your brother · With love
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
