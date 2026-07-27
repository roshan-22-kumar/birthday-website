"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, Volume2 } from "lucide-react";
import type { AudioMessage } from "@/data/audio";

function formatTime(s: number) {
  if (!isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const ss = Math.floor(s % 60);
  return `${m}:${ss.toString().padStart(2, "0")}`;
}

/* ── Waveform visualiser (static decorative bars) ── */
function Waveform({ playing, color }: { playing: boolean; color: string }) {
  const bars = 32;
  const heights = [
    3,5,8,12,18,24,30,26,20,16,22,28,32,28,22,18,
    14,20,26,30,24,18,12,16,22,26,20,14,10,7,5,3,
  ];
  return (
    <div className="flex items-end gap-0.5 h-10">
      {heights.map((h, i) => (
        <motion.div
          key={i}
          className="rounded-full flex-1"
          style={{ background: color, opacity: 0.7 }}
          animate={playing ? {
            height: [`${h}px`, `${Math.max(h * 0.4, 2)}px`, `${h}px`],
          } : { height: `${Math.max(h * 0.25, 2)}px` }}
          transition={playing ? {
            duration: 0.5 + (i % 4) * 0.15,
            delay: (i % 6) * 0.08,
            repeat: Infinity,
            ease: "easeInOut",
          } : { duration: 0.4 }}
        />
      ))}
    </div>
  );
}

interface Props {
  msg: AudioMessage;
  isActive: boolean;
  onActivate: () => void;
  idx: number;
}

export default function AudioPlayer({ msg, isActive, onActivate, idx }: Props) {
  const audioRef  = useRef<HTMLAudioElement>(null);
  const [playing,  setPlaying]  = useState(false);
  const [progress, setProgress] = useState(0);
  const [current,  setCurrent]  = useState(0);
  const [duration, setDuration] = useState(0);
  const [loaded,   setLoaded]   = useState(false);

  // Pause when another card becomes active
  useEffect(() => {
    if (!isActive && playing) {
      audioRef.current?.pause();
      setPlaying(false);
    }
  }, [isActive, playing]);

  const onTimeUpdate = useCallback(() => {
    const a = audioRef.current; if (!a) return;
    setCurrent(a.currentTime);
    setProgress(a.duration ? (a.currentTime / a.duration) * 100 : 0);
  }, []);

  const onLoaded = useCallback(() => {
    setDuration(audioRef.current?.duration ?? 0);
    setLoaded(true);
  }, []);

  const onEnded = useCallback(() => { setPlaying(false); setProgress(100); }, []);

  const togglePlay = () => {
    const a = audioRef.current; if (!a) return;
    onActivate();
    if (playing) { a.pause(); setPlaying(false); }
    else         { a.play().catch(() => {}); setPlaying(true); }
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const a = audioRef.current; if (!a || !a.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct  = (e.clientX - rect.left) / rect.width;
    a.currentTime = pct * a.duration;
  };

  const restart = () => {
    const a = audioRef.current; if (!a) return;
    a.currentTime = 0;
    setProgress(0);
    setCurrent(0);
    if (!playing) { a.play().catch(() => {}); setPlaying(true); onActivate(); }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-3xl overflow-hidden"
      style={{
        background: msg.gradient,
        border: `1px solid ${msg.color}28`,
        backdropFilter: "blur(20px)",
        boxShadow: playing
          ? `0 0 40px ${msg.color}30, 0 16px 48px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)`
          : `0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)`,
        transition: "box-shadow 0.6s ease",
      }}
    >
      {/* Animated top glow when playing */}
      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${msg.color}, transparent)`,
              boxShadow: `0 0 12px ${msg.color}`,
            }}
          />
        )}
      </AnimatePresence>

      {/* Rotating ring when playing */}
      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, rotate: 360 }}
            exit={{ opacity: 0 }}
            transition={{ rotate: { duration: 8, repeat: Infinity, ease: "linear" }, opacity: { duration: 0.4 } }}
            className="absolute top-5 right-5 w-10 h-10 rounded-full pointer-events-none"
            style={{
              background: `conic-gradient(from 0deg, transparent 60%, ${msg.color}50 80%, transparent 100%)`,
            }}
          />
        )}
      </AnimatePresence>

      <audio
        ref={audioRef}
        src={msg.src}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoaded}
        onEnded={onEnded}
        preload="metadata"
      />

      <div className="px-7 py-7">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <p
              className="text-xs font-semibold tracking-[0.22em] uppercase mb-1"
              style={{ color: msg.color, fontFamily: "var(--font-body)", opacity: 0.85 }}
            >
              {msg.role}
            </p>
            <h3
              className="text-xl md:text-2xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-display)", color: "#F8FAFC" }}
            >
              {msg.from}
            </h3>
            <p
              className="text-sm mt-0.5 italic"
              style={{ fontFamily: "var(--font-display)", color: "rgba(248,250,252,0.5)" }}
            >
              {msg.title}
            </p>
          </div>

          {/* Volume icon */}
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center mt-1"
            style={{
              background: `${msg.color}18`,
              border: `1px solid ${msg.color}28`,
            }}
          >
            <Volume2 size={15} style={{ color: msg.color }} />
          </div>
        </div>

        {/* Waveform */}
        <div className="mb-6">
          <Waveform playing={playing} color={msg.color} />
        </div>

        {/* Seek bar */}
        <div
          className="relative h-1 rounded-full mb-3 cursor-pointer group"
          style={{ background: "rgba(255,255,255,0.10)" }}
          onClick={seek}
        >
          <motion.div
            className="absolute left-0 top-0 h-full rounded-full"
            style={{ width: `${progress}%`, background: msg.color }}
            transition={{ duration: 0.1 }}
          />
          {/* Thumb */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            style={{
              left: `${progress}%`,
              transform: "translate(-50%, -50%)",
              background: msg.color,
              boxShadow: `0 0 8px ${msg.color}`,
            }}
          />
        </div>

        {/* Time */}
        <div className="flex justify-between text-xs mb-6" style={{ color: "rgba(248,250,252,0.35)", fontFamily: "var(--font-body)" }}>
          <span>{formatTime(current)}</span>
          <span>{loaded ? formatTime(duration) : "--:--"}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-5">
          {/* Restart */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            onClick={restart}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.10)",
              color: "rgba(248,250,252,0.55)",
            }}
            aria-label="Restart"
          >
            <RotateCcw size={14} />
          </motion.button>

          {/* Play / Pause */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={togglePlay}
            className="w-14 h-14 rounded-full flex items-center justify-center relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${msg.color}, ${msg.color}AA)`,
              boxShadow: playing
                ? `0 0 28px ${msg.color}60, 0 8px 24px rgba(0,0,0,0.3)`
                : `0 4px 16px rgba(0,0,0,0.3)`,
              transition: "box-shadow 0.4s",
            }}
            aria-label={playing ? "Pause" : "Play"}
          >
            {/* Shimmer */}
            <motion.span
              className="absolute inset-0"
              style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.22) 50%, transparent 70%)" }}
              animate={playing ? { x: ["-100%", "200%"] } : {}}
              transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1 }}
            />
            <AnimatePresence mode="wait" initial={false}>
              {playing ? (
                <motion.span key="pause" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.15 }}>
                  <Pause size={22} fill="#070B18" style={{ color: "#070B18" }} />
                </motion.span>
              ) : (
                <motion.span key="play" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.15 }}>
                  <Play size={22} fill="#070B18" style={{ color: "#070B18", marginLeft: 2 }} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Spacer for symmetry */}
          <div className="w-9 h-9" />
        </div>
      </div>
    </motion.div>
  );
}
