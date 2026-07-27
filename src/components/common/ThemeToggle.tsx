"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      whileTap={{ scale: 0.90 }}
      className="relative w-12 h-6 rounded-full flex items-center px-0.5 focus:outline-none"
      style={{
        background: isDark
          ? "rgba(125,211,252,0.12)"
          : "rgba(14,165,233,0.14)",
        border: `1px solid ${isDark ? "rgba(125,211,252,0.22)" : "rgba(14,165,233,0.28)"}`,
        backdropFilter: "blur(8px)",
      }}
    >
      <motion.div
        animate={{ x: isDark ? 24 : 0 }}
        transition={{ type: "spring", stiffness: 440, damping: 28 }}
        className="w-5 h-5 rounded-full flex items-center justify-center shadow-md"
        style={{
          background: isDark
            ? "linear-gradient(135deg, #7DD3FC, #38BDF8)"
            : "linear-gradient(135deg, #F8FAFC, #E0F2FE)",
          boxShadow: isDark
            ? "0 0 8px rgba(125,211,252,0.4)"
            : "0 2px 8px rgba(14,165,233,0.2)",
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 45 }}
              transition={{ duration: 0.18 }}
            >
              <Moon size={10} className="text-slate-900" />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ opacity: 0, rotate: 45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -45 }}
              transition={{ duration: 0.18 }}
            >
              <Sun size={10} className="text-sky-600" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.button>
  );
}
