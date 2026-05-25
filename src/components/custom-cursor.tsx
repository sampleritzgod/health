"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  // Motion values for spring physics (smooth lagging cursor)
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Background spotlight (follows mouse instantly or with spring)
  const glowX = useMotionValue(-500);
  const glowY = useMotionValue(-500);
  const glowXSpring = useSpring(glowX, { damping: 50, stiffness: 200 });
  const glowYSpring = useSpring(glowY, { damping: 50, stiffness: 200 });

  useEffect(() => {
    setMounted(true);
    setIsMobile(window.matchMedia("(max-width: 1024px)").matches);

    // Hide default cursor on desktop
    document.body.classList.add("custom-cursor-active");

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      glowX.set(e.clientX);
      glowY.set(e.clientY);
      
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if target or parent is interactive
      const isInteractive = 
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("a") || 
        target.closest("button") || 
        target.closest('[role="button"]') ||
        target.classList.contains("interactive-card");

      if (isInteractive) {
        setHovered(true);
        // Custom text for specific items
        const textAttr = target.closest("[data-cursor]")?.getAttribute("data-cursor");
        if (textAttr) {
          setCursorText(textAttr);
        } else {
          setCursorText("");
        }
      } else {
        setHovered(false);
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, glowX, glowY, visible]);

  if (!mounted) {
    // Return empty shell during SSR to prevent hydration mismatches
    return null;
  }

  if (isMobile) {
    // Return subtle glowing background blob on mobile, but no custom cursor dot
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-luxury-primary/10 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-luxury-glow/5 blur-[150px]" />
      </div>
    );
  }

  return (
    <>
      {/* Background Spotlight Glow */}
      <motion.div
        className="glow-spotlight"
        style={{
          left: glowXSpring,
          top: glowYSpring,
        }}
      />

      {/* Floating Custom Cursor Ring */}
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-luxury-glow/40 pointer-events-none z-[9999] flex items-center justify-center -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          scale: hovered ? 2.2 : 1,
          backgroundColor: hovered ? "rgba(110, 231, 183, 0.1)" : "rgba(110, 231, 183, 0)",
          borderColor: hovered ? "rgba(110, 231, 183, 1)" : "rgba(110, 231, 183, 0.4)",
        }}
        animate={{
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "tween", duration: 0.15 }}
      >
        {cursorText && (
          <span className="text-[5px] uppercase tracking-widest font-sans font-semibold text-luxury-bg">
            {cursorText}
          </span>
        )}
        {/* Core Dot */}
        <div className="w-1 h-1 rounded-full bg-luxury-glow" />
      </motion.div>
    </>
  );
}
