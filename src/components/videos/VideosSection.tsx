"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import SectionWrapper from "@/components/common/SectionWrapper";
import SectionHeading from "@/components/common/SectionHeading";
import { videos } from "@/data/content";

export default function VideosSection() {
  const [playing, setPlaying] = useState<number | null>(null);

  return (
    <SectionWrapper id="videos" className="py-28 px-6" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          label="Moving Memories"
          title="Special Videos"
          subtitle="Some moments are too beautiful for photographs alone."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {videos.map((video, idx) => (
            <motion.div
              key={video.src}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="relative rounded-2xl overflow-hidden"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-card)",
                backdropFilter: "blur(20px)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              {/* Video area */}
              <div className="relative" style={{ aspectRatio: "9/16" }}>
                {playing === idx ? (
                  <video
                    src={video.src}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                    onEnded={() => setPlaying(null)}
                  />
                ) : (
                  <>
                    <video
                      src={video.src}
                      className="w-full h-full object-cover"
                      muted playsInline preload="metadata"
                      style={{ opacity: 0.55 }}
                    />
                    {/* Gradient overlay */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, transparent 40%, rgba(7,11,24,0.80) 100%)",
                      }}
                    />
                    {/* Play */}
                    <button
                      onClick={() => setPlaying(idx)}
                      className="absolute inset-0 flex items-center justify-center"
                      aria-label={`Play ${video.title}`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.12 }}
                        whileTap={{ scale: 0.94 }}
                        className="w-14 h-14 rounded-full flex items-center justify-center"
                        style={{
                          background: "rgba(125,211,252,0.14)",
                          border: "1px solid rgba(125,211,252,0.35)",
                          backdropFilter: "blur(12px)",
                          boxShadow: "0 0 24px rgba(125,211,252,0.20)",
                        }}
                      >
                        <Play size={20} style={{ color: "var(--accent-primary)", marginLeft: 2 }} fill="currentColor" />
                      </motion.div>
                    </button>
                  </>
                )}
              </div>

              {/* Caption */}
              <div className="px-4 py-3.5">
                <p
                  className="font-semibold text-sm mb-0.5"
                  style={{ fontFamily: "var(--font-display)", color: "var(--text-heading)" }}
                >
                  {video.title}
                </p>
                <p
                  className="text-xs"
                  style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)" }}
                >
                  {video.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
