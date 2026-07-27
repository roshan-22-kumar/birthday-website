"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionWrapper from "@/components/common/SectionWrapper";
import SectionHeading from "@/components/common/SectionHeading";
import { galleryImages } from "@/data/gallery";
import type { GalleryImage } from "@/types";

const CATS: { key: GalleryImage["category"] | "all"; label: string }[] = [
  { key: "all",          label: "All Memories"    },
  { key: "birthdaygirl", label: "AVI"              },
  { key: "family",       label: "Family"           },
  { key: "friends",      label: "Friends"          },
];

const ROTATIONS = [-2.5, 1.8, -1.2, 3, -2, 1.5, -3, 2.2, -1.5, 2.8, -1, 2];

function PolaroidCard({ img, idx, onClick }: { img: GalleryImage; idx: number; onClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const mx  = useMotionValue(0);
  const my  = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 200, damping: 26 });
  const smy = useSpring(my, { stiffness: 200, damping: 26 });
  const rx  = useTransform(smy, [-0.5, 0.5], [8, -8]);
  const ry  = useTransform(smx, [-0.5, 0.5], [-8, 8]);

  const move  = (e: React.MouseEvent) => {
    if (flipped) return;
    const el = ref.current; if (!el) return;
    const r  = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width  - 0.5);
    my.set((e.clientY - r.top)  / r.height - 0.5);
  };
  const leave = () => { mx.set(0); my.set(0); };

  const rot = ROTATIONS[idx % ROTATIONS.length];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 32, rotate: rot }}
      animate={{ opacity: 1, y: 0, rotate: rot }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.55, delay: idx * 0.025, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ rotate: 0, scale: 1.05, zIndex: 10, transition: { duration: 0.3 } }}
      className="relative cursor-pointer"
      style={{ transformOrigin: "center bottom" }}
    >
      <motion.div
        ref={ref}
        onMouseMove={move}
        onMouseLeave={leave}
        style={{
          rotateX: flipped ? 0 : rx,
          rotateY: flipped ? 0 : ry,
          transformStyle: "preserve-3d",
          perspective: 800,
        }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Front */}
        <div
          style={{
            background: "var(--bg-card-solid)",
            padding: "7px 7px 26px",
            borderRadius: "4px",
            boxShadow: "0 8px 40px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.12)",
            backfaceVisibility: "hidden",
          }}
        >
          <div className="relative overflow-hidden" style={{ aspectRatio: "1/1" }}>
            <Image
              src={img.src} alt={img.alt} fill
              sizes="(max-width:640px) 45vw,(max-width:1024px) 28vw,20vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 55%)" }}
            />
          </div>
          <p
            className="text-center text-xs mt-1.5 truncate px-1"
            style={{ color: "var(--text-muted)", fontFamily: "var(--font-body)" }}
          >
            {img.alt}
          </p>
          <button
            onClick={e => { e.stopPropagation(); setFlipped(true); }}
            className="absolute top-1.5 right-1.5 w-4 h-4 flex items-center justify-center rounded-full opacity-0 hover:opacity-100 transition-opacity text-xs"
            style={{ background: "rgba(125,211,252,0.2)", color: "var(--accent-primary)" }}
            aria-label="Flip"
          >↻</button>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center rounded-sm"
          style={{
            background: "linear-gradient(145deg, #0D1424, #111827)",
            border: "1px solid rgba(125,211,252,0.15)",
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="w-4 h-px mb-3" style={{ background: "var(--accent-gold)" }} />
          <p
            className="text-xs leading-relaxed"
            style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}
          >
            {img.category === "birthdaygirl" && "A moment frozen in light"}
            {img.category === "family"       && "Love that never fades"}
            {img.category === "friends"      && "The best kind of chaos"}
          </p>
          <div className="w-4 h-px mt-3" style={{ background: "var(--accent-gold)" }} />
          <button
            onClick={e => { e.stopPropagation(); setFlipped(false); }}
            className="mt-3 text-xs px-2.5 py-1 rounded-full"
            style={{
              background: "rgba(125,211,252,0.12)",
              border: "1px solid rgba(125,211,252,0.2)",
              color: "var(--accent-primary)",
              fontFamily: "var(--font-body)",
            }}
          >
            ← flip back
          </button>
        </div>
      </motion.div>

      {!flipped && (
        <div className="absolute inset-0 rounded-sm" onClick={onClick} style={{ cursor: "zoom-in" }} />
      )}
    </motion.div>
  );
}

export default function GallerySection() {
  const [cat, setCat]       = useState<GalleryImage["category"] | "all">("all");
  const [lb,  setLb]        = useState<GalleryImage | null>(null);
  const [lbIdx, setLbIdx]   = useState(0);

  const filtered = cat === "all" ? galleryImages : galleryImages.filter(i => i.category === cat);

  const open = (img: GalleryImage, i: number) => { setLb(img); setLbIdx(i); };
  const prev = () => { const n = (lbIdx - 1 + filtered.length) % filtered.length; setLb(filtered[n]); setLbIdx(n); };
  const next = () => { const n = (lbIdx + 1) % filtered.length; setLb(filtered[n]); setLbIdx(n); };

  return (
    <SectionWrapper id="gallery" className="py-28 px-6" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Memories"
          title="The Gallery"
          subtitle="Hover to tilt · flip for a note · click to enlarge"
        />

        {/* Filters */}
        <div className="flex items-center justify-center gap-2 mb-14 flex-wrap">
          {CATS.map(c => (
            <motion.button
              key={c.key}
              onClick={() => setCat(c.key)}
              whileTap={{ scale: 0.94 }}
              className="px-5 py-2 rounded-full text-xs font-medium tracking-wide uppercase transition-all"
              style={{
                fontFamily: "var(--font-body)",
                background: cat === c.key
                  ? "linear-gradient(135deg, rgba(125,211,252,0.18), rgba(167,139,250,0.12))"
                  : "transparent",
                border: `1px solid ${cat === c.key ? "rgba(125,211,252,0.35)" : "rgba(125,211,252,0.12)"}`,
                color: cat === c.key ? "var(--accent-primary)" : "var(--text-muted)",
                backdropFilter: "blur(8px)",
              }}
            >
              {c.label}
              <span className="ml-1.5 opacity-50">
                ({c.key === "all" ? galleryImages.length : galleryImages.filter(i => i.category === c.key).length})
              </span>
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 md:gap-6"
          style={{ perspective: "1400px" }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((img, i) => (
              <PolaroidCard key={img.src} img={img} idx={i} onClick={() => open(img, i)} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {lb && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              style={{ background: "rgba(3,6,16,0.96)", backdropFilter: "blur(16px)" }}
              onClick={() => setLb(null)}
            >
              <button
                onClick={e => { e.stopPropagation(); prev(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10"
                style={{ background: "rgba(125,211,252,0.10)", border: "1px solid rgba(125,211,252,0.18)", color: "var(--accent-primary)" }}
              >
                <ChevronLeft size={18} />
              </button>

              <motion.div
                key={lb.src}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onClick={e => e.stopPropagation()}
                className="relative max-w-2xl w-full rounded-2xl overflow-hidden"
                style={{
                  background: "var(--bg-card-solid)",
                  border: "1px solid var(--border-card)",
                  boxShadow: "0 40px 120px rgba(0,0,0,0.7)",
                }}
              >
                <div className="relative w-full" style={{ aspectRatio: "3/4" }}>
                  <Image src={lb.src} alt={lb.alt} fill className="object-contain" style={{ background: "#000" }} priority />
                </div>
                <div className="px-5 py-3 flex items-center justify-between">
                  <p className="text-sm font-medium" style={{ fontFamily: "var(--font-body)", color: "var(--text-secondary)" }}>{lb.alt}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
                    {lbIdx + 1} / {filtered.length}
                  </p>
                </div>
              </motion.div>

              <button
                onClick={e => { e.stopPropagation(); next(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10"
                style={{ background: "rgba(125,211,252,0.10)", border: "1px solid rgba(125,211,252,0.18)", color: "var(--accent-primary)" }}
              >
                <ChevronRight size={18} />
              </button>

              <button
                onClick={() => setLb(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "#F1F5F9" }}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
