"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import ThemeToggle from "@/components/common/ThemeToggle";
import { useRouter } from "next/navigation";

const links = [
  { label: "Gallery",  href: "#gallery",  external: false },
  { label: "Story",    href: "#timeline", external: false },
  { label: "Letter",   href: "#letter",   external: false },
  { label: "Wishes",   href: "#wishes",   external: false },
  { label: "Voices",   href: "/voices",   external: true  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const router = useRouter();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string, external: boolean) => {
    setOpen(false);
    if (external) { router.push(href); return; }
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.8, delay: 2.0, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-40"
      style={{
        background: scrolled
          ? isDark
            ? "rgba(7,11,24,0.88)"
            : "rgba(248,250,252,0.88)"
          : "transparent",
        backdropFilter:       scrolled ? "blur(20px) saturate(180%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        borderBottom: scrolled
          ? `1px solid ${isDark ? "rgba(125,211,252,0.08)" : "rgba(14,165,233,0.10)"}`
          : "none",
        transition: "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
        boxShadow: scrolled
          ? isDark ? "0 8px 32px rgba(0,0,0,0.40)" : "0 8px 32px rgba(14,165,233,0.06)"
          : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">

        {/* Wordmark */}
        <button
          onClick={() => go("#hero", false)}
          className="flex items-center gap-3 group"
        >
          <span
            className="text-2xl font-bold tracking-widest uppercase"
            style={{
              fontFamily: "var(--font-display)",
              background: "linear-gradient(135deg, var(--accent-primary), var(--accent-lavender))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            AVI
          </span>
          <span
            className="text-sm tracking-[0.18em] uppercase hidden sm:block"
            style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)" }}
          >
            August 1
          </span>
        </button>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map(link => (
            <button
              key={link.href}
              onClick={() => go(link.href, link.external)}
              className="relative text-base font-medium group"
              style={{
                fontFamily: "var(--font-body)",
                color: link.external ? "var(--accent-primary)" : "var(--text-secondary)",
              }}
            >
              {link.label}
              {link.external && (
                <span
                  className="ml-1 text-xs"
                  style={{ color: "var(--accent-primary)", opacity: 0.7 }}
                >♪</span>
              )}
              <span
                className="absolute -bottom-0.5 left-0 w-0 group-hover:w-full h-px rounded-full transition-all duration-300"
                style={{ background: "linear-gradient(90deg, var(--accent-primary), var(--accent-lavender))" }}
              />
            </button>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-5">
          <ThemeToggle />
          <button
            className="md:hidden p-1.5"
            style={{ color: "var(--text-secondary)" }}
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t px-5 pb-5"
            style={{
              background: isDark ? "rgba(7,11,24,0.97)" : "rgba(248,250,252,0.97)",
              backdropFilter: "blur(20px)",
              borderColor: isDark ? "rgba(125,211,252,0.08)" : "rgba(14,165,233,0.10)",
            }}
          >
            {links.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => go(link.href, link.external)}
                className="block w-full text-left py-4 border-b last:border-0 text-base font-medium"
                style={{
                  fontFamily: "var(--font-body)",
                  color: link.external ? "var(--accent-primary)" : "var(--text-primary)",
                  borderColor: isDark ? "rgba(125,211,252,0.07)" : "rgba(14,165,233,0.08)",
                }}
              >
                {link.label}{link.external ? " ♪" : ""}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
