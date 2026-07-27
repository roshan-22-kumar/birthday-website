"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import AudioPlayer from "@/components/audio/AudioPlayer";
import { audioMessages } from "@/data/audio";
import AuroraBackground from "@/components/common/AuroraBackground";
import StarField from "@/components/common/StarField";

export default function VoicesPage() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const router = useRouter();

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ background: "#070B18" }}
    >
      {/* Ambient layers */}
      <AuroraBackground />
      <StarField />

      {/* Noise */}
      <div
        className="fixed inset-0 pointer-events-none z-10"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
          opacity: 0.028,
          mixBlendMode: "overlay",
        }}
      />

      {/* Content */}
      <div className="relative z-20 min-h-screen flex flex-col px-5 sm:px-8 pb-20">

        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => router.push("/")}
          className="flex items-center gap-2 w-fit mt-8 mb-16 group"
          style={{ color: "rgba(125,211,252,0.55)", fontFamily: "var(--font-body)" }}
        >
          <ChevronLeft
            size={16}
            className="transition-transform duration-200 group-hover:-translate-x-1"
          />
          <span className="text-sm tracking-wide">Back</span>
        </motion.button>

        {/* Hero text */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          {/* Eyebrow */}
          <p
            className="text-xs tracking-[0.28em] uppercase mb-5"
            style={{ color: "rgba(125,211,252,0.5)", fontFamily: "var(--font-body)" }}
          >
            Special Voices
          </p>

          {/* Title */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span
              style={{
                background:
                  "linear-gradient(135deg, #F8FAFC 0%, #7DD3FC 40%, #A78BFA 70%, #F8D56B 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Voices For You
            </span>
          </h1>

          <p
            className="text-base md:text-lg leading-relaxed italic"
            style={{ fontFamily: "var(--font-display)", color: "rgba(186,230,253,0.55)" }}
          >
            The people who love you most
            <br />
            have something they want to say.
          </p>

          {/* Ornament */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div
              className="h-px w-16"
              style={{ background: "linear-gradient(90deg, transparent, rgba(125,211,252,0.35))" }}
            />
            <span style={{ color: "rgba(248,213,107,0.5)", fontSize: 11 }}>✦</span>
            <div
              className="h-px w-8"
              style={{ background: "linear-gradient(90deg, rgba(248,213,107,0.4), rgba(167,139,250,0.3))" }}
            />
            <span style={{ color: "rgba(248,213,107,0.5)", fontSize: 11 }}>✦</span>
            <div
              className="h-px w-16"
              style={{ background: "linear-gradient(90deg, rgba(125,211,252,0.35), transparent)" }}
            />
          </div>
        </motion.div>

        {/* Instruction */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-xs tracking-widest uppercase mb-10"
          style={{ color: "rgba(125,211,252,0.28)", fontFamily: "var(--font-body)" }}
        >
          Press play to hear their message
        </motion.p>

        {/* Audio cards */}
        <div className="max-w-5xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {audioMessages.map((msg, idx) => (
            <AudioPlayer
              key={msg.id}
              msg={msg}
              idx={idx}
              isActive={activeId === msg.id}
              onActivate={() => setActiveId(msg.id)}
            />
          ))}
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-center mt-20 max-w-sm mx-auto"
        >
          <div
            className="h-px w-20 mx-auto mb-8"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(125,211,252,0.25), transparent)",
            }}
          />
          <p
            className="text-sm italic leading-relaxed"
            style={{ fontFamily: "var(--font-display)", color: "rgba(186,230,253,0.35)" }}
          >
            &ldquo;The most precious sounds in the world are the voices of the people who love you.&rdquo;
          </p>
        </motion.div>
      </div>
    </div>
  );
}
