"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useAnimationControls } from "framer-motion";

/* ─── Floating decoration element ─────────────────────────── */
interface DecoItem {
  id: number;
  emoji: string;
  size: number;
  x: number;       // % from left
  y: number;       // % from top
  duration: number;
  delay: number;
  amplitude: number;
  rotate: number;
}

const DECO: DecoItem[] = [
  // cakes – large
  { id: 1,  emoji: "🎂", size: 100, x: 5,  y: 8,  duration: 7,  delay: 0,    amplitude: 18, rotate: -12 },
  { id: 2,  emoji: "🎂", size: 88,  x: 82, y: 70, duration: 8,  delay: 1.2,  amplitude: 20, rotate: 10  },
  { id: 3,  emoji: "🍰", size: 80,  x: 68, y: 10, duration: 9,  delay: 0.5,  amplitude: 14, rotate: 8   },
  // chocolates – large
  { id: 4,  emoji: "🍫", size: 90,  x: 88, y: 12, duration: 6,  delay: 2,    amplitude: 22, rotate: 15  },
  { id: 5,  emoji: "🍫", size: 75,  x: 2,  y: 72, duration: 7,  delay: 0.8,  amplitude: 16, rotate: -8  },
  { id: 6,  emoji: "🍭", size: 85,  x: 55, y: 80, duration: 8,  delay: 1.5,  amplitude: 18, rotate: 12  },
  // balloons
  { id: 7,  emoji: "🎈", size: 78,  x: 20, y: 3,  duration: 10, delay: 0.3,  amplitude: 25, rotate: -5  },
  { id: 8,  emoji: "🎈", size: 70,  x: 75, y: 2,  duration: 9,  delay: 1.8,  amplitude: 22, rotate: 7   },
  // gifts
  { id: 9,  emoji: "🎁", size: 82,  x: 3,  y: 40, duration: 7,  delay: 2.5,  amplitude: 14, rotate: -10 },
  { id: 10, emoji: "🎁", size: 72,  x: 90, y: 42, duration: 8,  delay: 0.7,  amplitude: 18, rotate: 8   },
  // stars / sparkles
  { id: 11, emoji: "✨", size: 65,  x: 35, y: 5,  duration: 5,  delay: 1,    amplitude: 20, rotate: 0   },
  { id: 12, emoji: "🌟", size: 68,  x: 62, y: 90, duration: 6,  delay: 0.4,  amplitude: 16, rotate: 15  },
  { id: 13, emoji: "⭐", size: 60,  x: 15, y: 88, duration: 7,  delay: 1.6,  amplitude: 18, rotate: -6  },
  // candles / party
  { id: 14, emoji: "🕯️", size: 70,  x: 48, y: 3,  duration: 8,  delay: 2.2,  amplitude: 12, rotate: 0   },
  { id: 15, emoji: "🎉", size: 80,  x: 92, y: 55, duration: 7,  delay: 0.9,  amplitude: 20, rotate: 20  },
  { id: 16, emoji: "🍬", size: 65,  x: 8,  y: 55, duration: 9,  delay: 1.3,  amplitude: 15, rotate: -15 },
  { id: 17, emoji: "🎊", size: 75,  x: 40, y: 92, duration: 8,  delay: 0.6,  amplitude: 22, rotate: 5   },
  { id: 18, emoji: "🍩", size: 72,  x: 78, y: 85, duration: 7,  delay: 1.9,  amplitude: 17, rotate: -9  },
];

/* ─── Burst particle on success ───────────────────────────── */
const BURST_EMOJIS = ["🎂","🎉","✨","🌟","💙","🎈","🍫","🎁","⭐","🎊"];

const BURST_PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: 20 + ((i * 17) % 60),
  yEnd: -300 - ((i * 37) % 400),
  xDrift: ((i % 2 === 0 ? 1 : -1) * ((i * 23) % 300)),
  rotate: ((i % 2 === 0 ? 1 : -1) * ((i * 41) % 360)),
  duration: 1.5 + (i % 10) * 0.1,
  delay: (i % 8) * 0.05,
  emoji: BURST_EMOJIS[i % BURST_EMOJIS.length],
}));

function BurstParticles({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div className="fixed inset-0 pointer-events-none z-60 overflow-hidden">
      {BURST_PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute text-3xl"
          style={{ left: `${p.left}%`, top: "50%" }}
          initial={{ y: 0, opacity: 1, scale: 0.5 }}
          animate={{
            y: [-20, p.yEnd],
            x: [p.xDrift],
            opacity: [1, 1, 0],
            scale: [0.5, 1.2, 0.8],
            rotate: [0, p.rotate],
          }}
          transition={{ duration: p.duration, ease: "easeOut", delay: p.delay }}
        >
          {p.emoji}
        </motion.div>
      ))}
    </div>
  );
}

/* ─── Main Lock Screen ────────────────────────────────────── */
interface LockScreenProps {
  onUnlock: () => void;
}

const CORRECT = { day: "22", month: "05", year: "2005" };

export default function LockScreen({ onUnlock }: LockScreenProps) {
  const [day, setDay]     = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear]   = useState("");
  const [status, setStatus] = useState<"idle" | "wrong" | "correct">("idle");
  const [burst, setBurst]   = useState(false);

  const shakeControls = useAnimationControls();
  const monthRef = useRef<HTMLInputElement>(null);
  const yearRef  = useRef<HTMLInputElement>(null);

  // Auto-advance focus
  useEffect(() => {
    if (day.length === 2) monthRef.current?.focus();
  }, [day]);
  useEffect(() => {
    if (month.length === 2) yearRef.current?.focus();
  }, [month]);

  const handleSubmit = async () => {
    const d = day.padStart(2, "0");
    const m = month.padStart(2, "0");
    const y = year;

    if (d === CORRECT.day && m === CORRECT.month && y === CORRECT.year) {
      setStatus("correct");
      setBurst(true);
      // Wait for burst animation then open site
      setTimeout(() => onUnlock(), 2000);
    } else {
      setStatus("wrong");
      await shakeControls.start({
        x: [0, -14, 14, -10, 10, -6, 6, 0],
        transition: { duration: 0.5 },
      });
      setStatus("idle");
      setDay(""); setMonth(""); setYear("");
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  const inputBase: React.CSSProperties = {
    background: "rgba(255,255,255,0.12)",
    border: "2px solid rgba(255,255,255,0.25)",
    borderRadius: "16px",
    color: "#ffffff",
    fontSize: "2rem",
    fontWeight: 700,
    textAlign: "center",
    outline: "none",
    letterSpacing: "0.1em",
    backdropFilter: "blur(8px)",
    transition: "border-color 0.2s, box-shadow 0.2s",
    width: "100%",
    padding: "14px 8px",
  };

  const inputFocus: React.CSSProperties = {
    borderColor: "rgba(135, 206, 235, 0.9)",
    boxShadow: "0 0 0 4px rgba(135, 206, 235, 0.2)",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0a0a1a 0%, #0d1b3e 40%, #1a0a2e 70%, #0a1a0a 100%)",
      }}
    >
      {/* ── Floating decorations ── */}
      {DECO.map((d) => (
        <motion.div
          key={d.id}
          className="absolute select-none pointer-events-none"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            fontSize: d.size,
            rotate: d.rotate,
            filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.4))",
            opacity: 0.75,
          }}
          animate={{
            y: [0, -d.amplitude, 0],
            rotate: [d.rotate, d.rotate + 6, d.rotate - 4, d.rotate],
          }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {d.emoji}
        </motion.div>
      ))}

      {/* ── Glow blobs behind the card ── */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(135,206,235,0.25), transparent 70%)", top: "20%", left: "30%" }}
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        className="absolute w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(180,130,255,0.2), transparent 70%)", bottom: "15%", right: "25%" }}
      />

      {/* ── Card ── */}
      <motion.div
        animate={shakeControls}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, type: "spring", stiffness: 120, damping: 18 }}
          style={{
            background: "rgba(10, 10, 30, 0.72)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(135, 206, 235, 0.25)",
            borderRadius: "32px",
            boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05) inset",
            padding: "44px 36px 40px",
          }}
        >
          {/* Icon + title */}
          <div className="text-center mb-8">
            <motion.div
              animate={{ rotate: [0, 15, -10, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
              className="text-6xl mb-4 block"
            >
              🎂
            </motion.div>
            <h1
              className="text-3xl font-black tracking-tight text-white mb-2"
              style={{ fontFamily: "var(--font-display, system-ui)" }}
            >
              A surprise waits for you
            </h1>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(186,230,253,0.8)", fontFamily: "var(--font-body, system-ui)" }}
            >
              Enter your birthday date to unlock it
              <br />
              <span style={{ color: "rgba(186,230,253,0.5)", fontSize: "12px" }}>
                DD &nbsp;/&nbsp; MM &nbsp;/&nbsp; YYYY
              </span>
            </p>
          </div>

          {/* Date input row */}
          <div className="flex items-center gap-3 mb-6">
            {/* Day */}
            <div className="flex-1">
              <label className="block text-xs text-center mb-1.5" style={{ color: "rgba(186,230,253,0.6)", fontFamily: "var(--font-body, system-ui)" }}>
                Day
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={2}
                placeholder="DD"
                value={day}
                onChange={(e) => setDay(e.target.value.replace(/\D/g, "").slice(0, 2))}
                onKeyDown={handleKey}
                onFocus={(e) => Object.assign(e.target.style, inputFocus)}
                onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.25)"; e.target.style.boxShadow = "none"; }}
                style={inputBase}
                autoFocus
              />
            </div>

            <span className="text-white text-2xl font-bold pb-1 mt-4 opacity-50">/</span>

            {/* Month */}
            <div className="flex-1">
              <label className="block text-xs text-center mb-1.5" style={{ color: "rgba(186,230,253,0.6)", fontFamily: "var(--font-body, system-ui)" }}>
                Month
              </label>
              <input
                ref={monthRef}
                type="text"
                inputMode="numeric"
                maxLength={2}
                placeholder="MM"
                value={month}
                onChange={(e) => setMonth(e.target.value.replace(/\D/g, "").slice(0, 2))}
                onKeyDown={handleKey}
                onFocus={(e) => Object.assign(e.target.style, inputFocus)}
                onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.25)"; e.target.style.boxShadow = "none"; }}
                style={inputBase}
              />
            </div>

            <span className="text-white text-2xl font-bold pb-1 mt-4 opacity-50">/</span>

            {/* Year */}
            <div style={{ flex: "1.6" }}>
              <label className="block text-xs text-center mb-1.5" style={{ color: "rgba(186,230,253,0.6)", fontFamily: "var(--font-body, system-ui)" }}>
                Year
              </label>
              <input
                ref={yearRef}
                type="text"
                inputMode="numeric"
                maxLength={4}
                placeholder="YYYY"
                value={year}
                onChange={(e) => setYear(e.target.value.replace(/\D/g, "").slice(0, 4))}
                onKeyDown={handleKey}
                onFocus={(e) => Object.assign(e.target.style, inputFocus)}
                onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.25)"; e.target.style.boxShadow = "none"; }}
                style={inputBase}
              />
            </div>
          </div>

          {/* Error message */}
          <AnimatePresence>
            {status === "wrong" && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center text-sm mb-4 font-medium"
                style={{ color: "#fca5a5", fontFamily: "var(--font-body, system-ui)" }}
              >
                ❌ Hmm, that&apos;s not right. Think about your special day…
              </motion.p>
            )}
          </AnimatePresence>

          {/* Success message */}
          <AnimatePresence>
            {status === "correct" && (
              <motion.p
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center text-base mb-4 font-bold"
                style={{ color: "#86efac", fontFamily: "var(--font-body, system-ui)" }}
              >
                🎉 Yes! Opening your surprise…
              </motion.p>
            )}
          </AnimatePresence>

          {/* Unlock button */}
          <motion.button
            onClick={handleSubmit}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            disabled={status === "correct"}
            className="w-full py-4 rounded-2xl font-bold text-base relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #38bdf8, #60a5fa)",
              color: "#0a0a1a",
              fontFamily: "var(--font-display, system-ui)",
              boxShadow: "0 8px 24px rgba(56,189,248,0.4)",
              opacity: status === "correct" ? 0.7 : 1,
              cursor: status === "correct" ? "default" : "pointer",
            }}
          >
            {/* shimmer */}
            <motion.span
              className="absolute inset-0 pointer-events-none"
              style={{ background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.35) 50%, transparent 60%)" }}
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
            />
            <span className="relative z-10">
              {status === "correct" ? "Opening… 🎂" : "Unlock My Surprise 🔓"}
            </span>
          </motion.button>

          {/* Hint */}
          <p
            className="text-center text-xs mt-5 opacity-40 text-white"
            style={{ fontFamily: "var(--font-body, system-ui)" }}
          >
            Hint: the day you came into this world 🌟
          </p>
        </motion.div>
      </motion.div>

      {/* Burst particles on success */}
      <BurstParticles active={burst} />

      {/* Full-screen flash on unlock */}
      <AnimatePresence>
        {status === "correct" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="fixed inset-0 pointer-events-none z-70"
            style={{ background: "radial-gradient(circle, rgba(135,206,235,0.6), transparent 70%)" }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
