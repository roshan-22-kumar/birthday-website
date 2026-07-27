"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

export default function AuroraBackground() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const orbs = [
    { color: isDark ? "rgba(125,211,252,0.07)" : "rgba(125,211,252,0.16)", w: 700, h: 500, top: "-10%", left: "-5%",  dur: 18, delay: 0   },
    { color: isDark ? "rgba(167,139,250,0.05)" : "rgba(167,139,250,0.12)", w: 600, h: 600, top: "20%",  left: "60%",  dur: 22, delay: 4   },
    { color: isDark ? "rgba(249,168,212,0.04)" : "rgba(249,168,212,0.10)", w: 500, h: 400, top: "60%",  left: "10%",  dur: 26, delay: 8   },
    { color: isDark ? "rgba(125,211,252,0.05)" : "rgba(14,165,233,0.08)",  w: 400, h: 500, top: "80%",  left: "75%",  dur: 20, delay: 12  },
    { color: isDark ? "rgba(248,213,107,0.04)" : "rgba(248,213,107,0.08)", w: 350, h: 350, top: "40%",  left: "35%",  dur: 30, delay: 5   },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.w,
            height: orb.h,
            top: orb.top,
            left: orb.left,
            background: `radial-gradient(ellipse, ${orb.color} 0%, transparent 70%)`,
            filter: "blur(40px)",
          }}
          animate={{
            x: [0, 40, -20, 30, 0],
            y: [0, -30, 20, -10, 0],
            scale: [1, 1.08, 0.95, 1.04, 1],
          }}
          transition={{
            duration: orb.dur,
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
