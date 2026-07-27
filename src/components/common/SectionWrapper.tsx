"use client";

import { motion } from "framer-motion";
import { ReactNode, CSSProperties } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  style?: CSSProperties;
}

export default function SectionWrapper({
  children,
  className = "",
  id,
  style,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      style={style}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`w-full ${className}`}
    >
      {children}
    </motion.section>
  );
}
