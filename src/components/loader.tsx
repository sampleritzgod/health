"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hide loader after animations finish (approx 3 seconds)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  const titleWords = ["A", "E", "T", "H", "E", "R", "A"];

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const letterVariants = {
    initial: { y: 40, opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 bg-[#080D0C] z-[10000] flex flex-col items-center justify-center overflow-hidden"
          exit={{
            y: "-100%",
            transition: { duration: 1.1, ease: [0.85, 0, 0.15, 1] as const },
          }}
        >
          {/* Ambient Glowing Spot in Center */}
          <div className="absolute w-[400px] h-[400px] rounded-full bg-luxury-primary/10 blur-[120px] pointer-events-none" />

          {/* Luxury Brand Title Reveal */}
          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="flex space-x-4 md:space-x-8 mb-4 relative z-10"
          >
            {titleWords.map((letter, idx) => (
              <motion.span
                key={idx}
                variants={letterVariants}
                className="font-serif-luxury text-4xl md:text-7xl font-light tracking-wide text-luxury-text text-glow"
              >
                {letter}
              </motion.span>
            ))}
          </motion.div>

          {/* Subtext Reveal */}
          <motion.div
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 0.5, letterSpacing: "0.4em" }}
            transition={{ delay: 1.2, duration: 1.2, ease: "easeOut" }}
            className="text-[9px] md:text-[11px] font-sans uppercase font-medium text-luxury-glow mt-2 tracking-[0.4em] relative z-10"
          >
            INTEGRATIVE HEALTH & WELLNESS
          </motion.div>

          {/* Animated Line Indicator */}
          <div className="w-24 md:w-32 h-[1px] bg-luxury-muted/20 mt-8 overflow-hidden relative">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
              className="absolute top-0 left-0 h-full w-1/2 bg-gradient-to-r from-transparent via-luxury-glow to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
