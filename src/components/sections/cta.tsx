"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "../magnetic";

interface Particle {
  id: number;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
}

export default function CTA() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate coordinates on the client after mount to prevent SSR mismatch
    setParticles(
      Array.from({ length: 15 }, (_, i) => ({
        id: i,
        size: Math.random() * 4 + 2,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 5,
      }))
    );
  }, []);

  const handleScrollToBooking = () => {
    const bookingSection = document.querySelector("#booking");
    if (bookingSection) {
      (window as any).lenis?.scrollTo(bookingSection, { offset: -80 });
    }
  };

  return (
    <section className="relative py-32 md:py-40 bg-luxury-bg overflow-hidden border-t border-luxury-primary/10">
      
      {/* Dynamic shifting background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1110] via-luxury-dark-green to-[#080d0c] z-0" />

      {/* Radial glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-luxury-primary/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-luxury-glow/5 blur-[100px] pointer-events-none" />

      {/* Floating Particle Dots */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-luxury-glow/30"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 20, 0],
              opacity: [0.1, 0.6, 0.1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-20 text-center space-y-10">
        
        {/* Animated tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glassmorphism-light mx-auto"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-luxury-glow animate-pulse" />
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold uppercase text-luxury-glow">
            EMBARK TODAY
          </span>
        </motion.div>

        {/* Big Headline */}
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="font-serif-luxury text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[1.1] tracking-tight text-luxury-text text-glow">
            Your healing journey <br />
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-luxury-glow via-luxury-text to-luxury-muted">
              starts here
            </span>
          </h2>
          <p className="max-w-xl mx-auto font-sans text-[13px] md:text-[14px] leading-relaxed text-luxury-muted">
            Connect with our medical concierge to schedule your cellular diagnostics audit and begin building your longevity blueprint.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex justify-center pt-4">
          <Magnetic>
            <button
              onClick={handleScrollToBooking}
              className="flex items-center space-x-3 text-[11px] font-sans font-bold tracking-widest uppercase bg-luxury-glow hover:bg-emerald-300 text-[#080D0C] px-10 py-5 rounded-full shadow-[0_20px_40px_rgba(110,231,183,0.3)] transition-colors duration-300 group"
            >
              <span>Reserve Consultation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
        </div>

      </div>
    </section>
  );
}
