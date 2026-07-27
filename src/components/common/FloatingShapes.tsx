"use client";

import { motion } from "framer-motion";

const shapes = [
  { id: 1, x: "10%", size: 60, delay: 0,   duration: 8  },
  { id: 2, x: "85%", size: 40, delay: 1.5, duration: 10 },
  { id: 3, x: "25%", size: 25, delay: 3,   duration: 7  },
  { id: 4, x: "65%", size: 50, delay: 0.8, duration: 9  },
  { id: 5, x: "45%", size: 30, delay: 2.2, duration: 11 },
  { id: 6, x: "75%", size: 20, delay: 4,   duration: 6  },
];

export default function FloatingShapes() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute rounded-full bg-sky-200/20"
          style={{
            left: shape.x,
            width: shape.size,
            height: shape.size,
            top: "100%",
          }}
          animate={{
            y: -900,
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
