"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/common/SectionWrapper";
import SectionHeading from "@/components/common/SectionHeading";
import { timeline } from "@/data/content";

export default function TimelineSection() {
  return (
    <SectionWrapper id="timeline" className="py-28 px-6" style={{ background: "var(--bg-section-alt)" }}>
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          label="Her Story"
          title="Chapters of a Life"
          subtitle="Every year a new chapter. Every chapter more beautiful than the last."
        />

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-1/2"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(125,211,252,0.3) 15%, rgba(167,139,250,0.25) 50%, rgba(248,213,107,0.2) 85%, transparent 100%)",
            }}
          />

          <div className="space-y-10">
            {timeline.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={entry.year}
                  initial={{ opacity: 0, x: isLeft ? -36 : 36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.75, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex items-center gap-0 md:gap-0 pl-14 md:pl-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  } md:flex`}
                >
                  {/* Card */}
                  <div className={`flex-1 ${isLeft ? "md:pr-10" : "md:pl-10"}`}>
                    <motion.div
                      whileHover={{ y: -3, transition: { duration: 0.25 } }}
                      className="relative rounded-2xl p-6 overflow-hidden"
                      style={{
                        background: "var(--bg-card)",
                        border: "1px solid var(--border-card)",
                        backdropFilter: "blur(20px)",
                        boxShadow: "var(--shadow-card), var(--shadow-inset)",
                      }}
                    >
                      {/* Shimmer top */}
                      <motion.div
                        className="absolute top-0 left-0 right-0 h-px"
                        animate={{ opacity: [0.2, 0.7, 0.2] }}
                        transition={{ duration: 3.5, delay: idx * 0.5, repeat: Infinity }}
                        style={{
                          background:
                            "linear-gradient(90deg, transparent, var(--accent-primary), var(--accent-lavender), transparent)",
                        }}
                      />

                      <div className="flex items-center gap-2.5 mb-3">
                        <span
                          className="text-xs font-semibold px-2.5 py-1 rounded-full tracking-widest"
                          style={{
                            background: "rgba(125,211,252,0.10)",
                            border: "1px solid rgba(125,211,252,0.18)",
                            color: "var(--accent-primary)",
                            fontFamily: "var(--font-body)",
                          }}
                        >
                          {entry.year}
                        </span>
                      </div>
                      <h3
                        className="text-lg font-bold mb-1.5"
                        style={{ fontFamily: "var(--font-display)", color: "var(--text-heading)" }}
                      >
                        {entry.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ fontFamily: "var(--font-body)", color: "var(--text-tertiary)" }}
                      >
                        {entry.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Centre node */}
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.07 + 0.3 }}
                    className="absolute left-3 md:static md:flex hidden w-12 h-12 shrink-0 rounded-full items-center justify-center z-10 text-sm font-black"
                    style={{
                      background: "linear-gradient(135deg, var(--accent-primary), var(--accent-lavender))",
                      boxShadow: "0 0 20px rgba(125,211,252,0.30), 0 4px 12px rgba(0,0,0,0.25)",
                      color: "#070B18",
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    {entry.year.slice(-2)}
                  </motion.div>
                  {/* Mobile node */}
                  <div
                    className="absolute left-3 top-1/2 -translate-y-1/2 md:hidden w-6 h-6 rounded-full z-10"
                    style={{
                      background: "linear-gradient(135deg, var(--accent-primary), var(--accent-lavender))",
                      boxShadow: "0 0 12px rgba(125,211,252,0.4)",
                    }}
                  />

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
