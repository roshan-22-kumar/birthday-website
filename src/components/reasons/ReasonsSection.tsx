"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import SectionWrapper from "@/components/common/SectionWrapper";
import SectionHeading from "@/components/common/SectionHeading";
import { reasons } from "@/data/content";

function TiltCard({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx  = useMotionValue(0);
  const my  = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 150, damping: 20 });
  const smy = useSpring(my, { stiffness: 150, damping: 20 });
  const rx  = useTransform(smy, [-0.5, 0.5], [7, -7]);
  const ry  = useTransform(smx, [-0.5, 0.5], [-7, 7]);
  const gx  = useTransform(smx, [-0.5, 0.5], ["0%", "100%"]);
  const gy  = useTransform(smy, [-0.5, 0.5], ["0%", "100%"]);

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
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", perspective: 700, ...style }}
      className="relative h-full"
    >
      {children}
      {/* Glare */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.10) 0%, transparent 55%)`,
          transform: "translateZ(2px)",
        }}
      />
    </motion.div>
  );
}

export default function ReasonsSection() {
  return (
    <SectionWrapper id="reasons" className="py-28 px-6" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          label="About Her"
          title="Why AVI Is Amazing"
          subtitle="A few of the countless reasons she makes the world more beautiful."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" style={{ perspective: "1200px" }}>
          {reasons.map((reason, idx) => (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: idx * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <TiltCard>
                <div
                  className="group relative rounded-2xl p-5 h-full overflow-hidden cursor-default"
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-card)",
                    backdropFilter: "blur(20px)",
                    boxShadow: "var(--shadow-card), var(--shadow-inset)",
                    transition: "border-color 0.3s, box-shadow 0.3s",
                  }}
                >
                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-400"
                    style={{
                      background: "radial-gradient(ellipse at 50% 0%, rgba(125,211,252,0.08) 0%, transparent 70%)",
                    }}
                  />

                  {/* Shimmer top line */}
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-px"
                    animate={{ opacity: [0.1, 0.5, 0.1] }}
                    transition={{ duration: 4, delay: idx * 0.35, repeat: Infinity }}
                    style={{ background: "linear-gradient(90deg, transparent, var(--accent-primary), transparent)" }}
                  />

                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 8 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-3.5"
                      style={{
                        background: "rgba(125,211,252,0.08)",
                        border: "1px solid rgba(125,211,252,0.16)",
                      }}
                    >
                      {reason.emoji}
                    </motion.div>

                    <h3
                      className="text-sm font-bold mb-2"
                      style={{ fontFamily: "var(--font-display)", color: "var(--text-heading)" }}
                    >
                      {reason.title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ fontFamily: "var(--font-body)", color: "var(--text-tertiary)" }}
                    >
                      {reason.description}
                    </p>

                    {/* Progress bar */}
                    <div className="mt-4 h-px overflow-hidden rounded-full" style={{ background: "rgba(125,211,252,0.08)" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.07 + 0.4, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full"
                        style={{
                          background:
                            "linear-gradient(90deg, var(--accent-primary), var(--accent-lavender))",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Closing note */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-16 text-center"
        >
          <p
            className="text-xl md:text-2xl font-bold italic"
            style={{ fontFamily: "var(--font-display)", color: "var(--text-heading)" }}
          >
            &ldquo;And honestly? This list goes on forever.&rdquo;
          </p>
          <p
            className="mt-3 text-sm"
            style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)" }}
          >
            There&apos;s no word big enough to describe how incredible you are, AVI.
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
