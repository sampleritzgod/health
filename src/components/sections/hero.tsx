"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Magnetic from "../magnetic";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Parallax background image scroll shift
    gsap.to(bgRef.current, {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, { scope: heroRef });

  const handleScrollToNext = () => {
    const storySection = document.querySelector("#story");
    if (storySection) {
      (window as any).lenis?.scrollTo(storySection, { offset: -80 });
    }
  };

  const handleScrollToBooking = () => {
    const bookingSection = document.querySelector("#booking");
    if (bookingSection) {
      (window as any).lenis?.scrollTo(bookingSection, { offset: -80 });
    }
  };

  const handleScrollToServices = () => {
    const servicesSection = document.querySelector("#services");
    if (servicesSection) {
      (window as any).lenis?.scrollTo(servicesSection, { offset: -80 });
    }
  };

  return (
    <section ref={heroRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-luxury-dark-green">
      {/* Background Image with slow zoom */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          ref={bgRef}
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 0.4 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-[120%] bg-cover bg-center absolute -top-[10%]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1920&auto=format&fit=crop')`,
          }}
        />
        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg via-transparent to-luxury-bg/90 opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-bg/80 via-transparent to-luxury-bg/80" />
      </div>

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-8 relative z-10 flex flex-col justify-between h-full pt-32 pb-16">
        
        {/* Main Title & Subtitle Grid */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            {/* Animated Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.7, duration: 0.8 }}
              className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glassmorphism-light"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-luxury-glow animate-pulse" />
              <span className="text-[10px] tracking-[0.25em] font-sans font-bold uppercase text-luxury-glow">
                A New Paradigm in Healthcare
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="font-serif-luxury text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[1.05] tracking-tight text-luxury-text text-glow">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.9, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Longevity is
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-luxury-text via-luxury-glow to-luxury-muted font-italic italic"
              >
                Root Cause Healing
              </motion.span>
            </h1>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.3, duration: 0.9 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Magnetic>
                <button
                  onClick={handleScrollToBooking}
                  className="flex items-center space-x-3 text-[11px] font-sans font-bold tracking-widest uppercase bg-luxury-glow hover:bg-emerald-300 text-[#080D0C] px-8 py-4 rounded-full shadow-[0_15px_30px_rgba(110,231,183,0.25)] transition-colors duration-300 group"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </Magnetic>

              <Magnetic>
                <button
                  onClick={handleScrollToServices}
                  className="flex items-center space-x-3 text-[11px] font-sans font-bold tracking-widest uppercase bg-transparent hover:bg-luxury-text/5 text-luxury-text px-8 py-4 rounded-full border border-luxury-text/20 transition-colors duration-300"
                >
                  <span>Explore Treatments</span>
                </button>
              </Magnetic>
            </motion.div>
          </div>

          {/* Floating Luxury Glassmorphism Card */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 3.5, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 glassmorphism p-8 rounded-3xl relative overflow-hidden group shadow-[0_30px_60px_rgba(8,13,12,0.6)]"
          >
            {/* Backdrop glow blob */}
            <div className="absolute top-0 right-0 w-[150px] h-[150px] rounded-full bg-luxury-glow/10 blur-[50px] pointer-events-none group-hover:bg-luxury-glow/15 transition-all duration-500" />
            
            <div className="space-y-6 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-luxury-primary/30 flex items-center justify-center border border-luxury-glow/20">
                <span className="text-luxury-glow text-sm font-semibold">01</span>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif-luxury text-2xl font-normal text-luxury-text">
                  The Sanctuary for Cellular Rebirth
                </h3>
                <p className="font-sans text-[13px] leading-relaxed text-luxury-muted">
                  Integrating futuristic longevity diagnostics, bespoke hormonal optimization, and high-frequency cellular medicine in a sanctuary of luxury.
                </p>
              </div>

              <div className="pt-4 border-t border-luxury-primary/30 flex justify-between items-center text-[10px] tracking-widest uppercase font-sans font-bold text-luxury-glow">
                <span>RESTORING VITALITY</span>
                <span className="text-luxury-text/60">EST. 2026</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.8, duration: 0.8 }}
          className="flex flex-col items-center mt-auto"
        >
          <button
            onClick={handleScrollToNext}
            className="group flex flex-col items-center focus:outline-none"
            aria-label="Scroll to next section"
          >
            <span className="text-[10px] tracking-[0.25em] font-sans font-semibold text-luxury-muted uppercase transition-all duration-300 group-hover:text-luxury-glow group-hover:tracking-[0.3em]">
              Discover more
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="mt-3 w-8 h-8 rounded-full border border-luxury-text/15 flex items-center justify-center text-luxury-text/50 group-hover:border-luxury-glow/30 group-hover:text-luxury-glow transition-all duration-300"
            >
              <ArrowDown className="w-4 h-4" />
            </motion.div>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
