"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ isLoading }: { isLoading: boolean }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "#070B18" }}
        >
          {/* Ambient glow */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-96 h-96 rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(125,211,252,0.12) 0%, transparent 70%)",
              top: "15%", left: "25%",
            }}
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute w-72 h-72 rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)",
              bottom: "20%", right: "20%",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Ring pulse */}
            <div className="relative flex items-center justify-center">
              {[0,1,2].map(i => (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: 64 + i * 36,
                    height: 64 + i * 36,
                    border: `1px solid rgba(125,211,252,${0.25 - i * 0.06})`,
                  }}
                  animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.15, 0.6] }}
                  transition={{ duration: 2.4, delay: i * 0.5, repeat: Infinity }}
                />
              ))}
              {/* Center diamond */}
              <motion.div
                animate={{ rotate: [0, 180, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="w-10 h-10 flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, rgba(125,211,252,0.25), rgba(167,139,250,0.15))",
                  border: "1px solid rgba(125,211,252,0.3)",
                  borderRadius: "30%",
                }}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ background: "linear-gradient(135deg, #7DD3FC, #A78BFA)" }}
                />
              </motion.div>
            </div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="text-center"
            >
              <p
                className="text-xs tracking-[0.32em] uppercase mb-3"
                style={{ color: "rgba(125,211,252,0.55)", fontFamily: "var(--font-body)" }}
              >
                A memory crafted for you
              </p>
              <h1
                className="text-4xl md:text-5xl font-bold tracking-tight leading-none"
                style={{
                  fontFamily: "var(--font-display)",
                  background: "linear-gradient(135deg, #F8FAFC, #7DD3FC, #A78BFA)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Happy Birthday
              </h1>
              <motion.p
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-5xl md:text-6xl font-black tracking-tight mt-1"
                style={{
                  fontFamily: "var(--font-display)",
                  background: "linear-gradient(135deg, #F8D56B, #FDE68A, #F8D56B)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                AVI
              </motion.p>
            </motion.div>

            {/* Progress */}
            <div
              className="w-48 h-px overflow-hidden"
              style={{ background: "rgba(125,211,252,0.12)" }}
            >
              <motion.div
                className="h-full"
                style={{ background: "linear-gradient(90deg, transparent, #7DD3FC, #A78BFA)" }}
                initial={{ width: "0%", x: "-100%" }}
                animate={{ width: "100%", x: "0%" }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
