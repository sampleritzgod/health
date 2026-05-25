"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ShieldCheck, HeartPulse, Activity, Zap } from "lucide-react";

interface StoryStep {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  tag: string;
  imageUrl: string;
}

export default function Story() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const steps: StoryStep[] = [
    {
      id: 0,
      tag: "PHASE 01: SYMPTOMS",
      title: "Decoding the Whispers",
      subtitle: "Unexplained Fatigue, Sleep Dysfunction & Brain Fog",
      description: "Traditional healthcare often ignores silent signals, treating them as generic aging. We map your fatigue, unexplained inflammation, and micro-stressors to trace where cellular efficiency begins to degrade.",
      icon: <Activity className="w-5 h-5 text-red-400" />,
      imageUrl: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 1,
      tag: "PHASE 02: DIAGNOSIS",
      title: "Cellular Illuminations",
      subtitle: "Deep Biomarker Diagnostics & Epigenetic Mapping",
      description: "Through advanced blood chemistry, metabolic analysis, and DNA longevity tests, we shine a light on your biological reality. We uncover micro-deficiencies, heavy metal profiles, and hormone receptor changes before they trigger chronic symptoms.",
      icon: <Zap className="w-5 h-5 text-luxury-glow" />,
      imageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      tag: "PHASE 03: BESPOKE BLUEPRINT",
      title: "The Cellular Architecture",
      subtitle: "Personalized Hormonal & Nutritional Design",
      description: "Our world-class physicians design a custom therapy layout. A synergistic compound structure of bioidentical hormones, IV nutrient therapies, clinical gut protocols, and stress biohacking aligns your body back to its highest energetic frequency.",
      icon: <HeartPulse className="w-5 h-5 text-luxury-glow" />,
      imageUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 3,
      tag: "PHASE 04: LONGEVITY",
      title: "Sustained Vitality",
      subtitle: "Continuous Cellular Renovation & Age Reversal",
      description: "True health is dynamic, not a destination. With ongoing functional testing, personalized adaptogenic cycles, and direct cellular support, you transition from symptom management to building physical reserves for your next fifty years.",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const elements = containerRef.current.querySelectorAll(".story-trigger-element");
      
      let currentActive = 0;
      let minDistance = Infinity;

      elements.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        // Calculate distance from center of the viewport
        const centerDistance = Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2);
        if (centerDistance < minDistance) {
          minDistance = centerDistance;
          currentActive = index;
        }
      });

      setActiveIndex(currentActive);
    };

    window.addEventListener("scroll", handleScroll);
    // Trigger initial check
    setTimeout(handleScroll, 100);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="story" className="relative py-24 md:py-32 bg-luxury-bg border-t border-luxury-primary/10" ref={containerRef}>
      {/* Glow blobs */}
      <div className="absolute top-[30%] left-[-15%] w-[400px] h-[400px] rounded-full bg-luxury-primary/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[-15%] w-[500px] h-[500px] rounded-full bg-luxury-glow/5 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header Title */}
        <div className="max-w-3xl mb-16 md:mb-24 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold uppercase text-luxury-glow">
            OUR HEALING PHILOSOPHY
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-light leading-tight text-luxury-text text-glow">
            Root cause medicine designed to{" "}
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-luxury-glow via-luxury-text to-luxury-muted">
              renew your life
            </span>
          </h2>
        </div>

        {/* Story Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Sticky Left Column: Image transitions */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 h-[350px] sm:h-[450px] lg:h-[550px] w-full rounded-3xl overflow-hidden glassmorphism p-2 relative shadow-2xl">
            <div className="absolute inset-0 bg-[#080D0C]/40 z-10 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-luxury-bg/80 to-transparent z-10 pointer-events-none" />

            <div className="w-full h-full relative rounded-[1.4rem] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${steps[activeIndex].imageUrl}')`,
                  }}
                />
              </AnimatePresence>
            </div>

            {/* Stage Indicator Overlay */}
            <div className="absolute top-6 left-6 z-20 flex space-x-1.5 bg-[#080D0C]/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/5">
              {steps.map((step) => (
                <div
                  key={step.id}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    activeIndex === step.id ? "w-6 bg-luxury-glow" : "w-1.5 bg-luxury-muted/30"
                  }`}
                />
              ))}
            </div>

            {/* Bottom Title overlay */}
            <div className="absolute bottom-6 left-6 right-6 z-20 pointer-events-none">
              <span className="text-[9px] font-sans font-bold tracking-[0.25em] text-luxury-glow block mb-1">
                {steps[activeIndex].tag}
              </span>
              <h3 className="font-serif-luxury text-xl sm:text-2xl text-luxury-text">
                {steps[activeIndex].title}
              </h3>
            </div>
          </div>

          {/* Scrolling Right Column: Timeline Cards */}
          <div className="lg:col-span-6 space-y-16 lg:space-y-24 pb-12">
            {steps.map((step, idx) => {
              const isActive = activeIndex === idx;

              return (
                <div
                  key={step.id}
                  className="story-trigger-element relative pl-8 sm:pl-12 border-l border-luxury-primary/20 transition-all duration-500"
                >
                  {/* Timeline bullet dot */}
                  <div
                    className={`absolute -left-[13px] top-0 w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-700 ${
                      isActive
                        ? "bg-luxury-glow border-luxury-glow shadow-[0_0_15px_rgba(110,231,183,0.5)] scale-110"
                        : "bg-[#0b1110] border-luxury-primary/50"
                    }`}
                  >
                    {isActive ? (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#080D0C]" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-luxury-muted/30" />
                    )}
                  </div>

                  {/* Inner text content */}
                  <motion.div
                    animate={{
                      opacity: isActive ? 1 : 0.4,
                      y: isActive ? 0 : 10,
                    }}
                    transition={{ duration: 0.5 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${isActive ? "bg-luxury-glow/10 border border-luxury-glow/20" : "bg-luxury-primary/10"}`}>
                        {step.icon}
                      </div>
                      <span className="text-[10px] tracking-[0.2em] font-sans font-bold text-luxury-glow uppercase">
                        {step.tag}
                      </span>
                    </div>

                    <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-luxury-text">
                      {step.title}
                    </h3>
                    <h4 className="font-sans text-[14px] font-semibold text-luxury-text/80 italic leading-relaxed">
                      {step.subtitle}
                    </h4>
                    <p className="font-sans text-[13px] sm:text-[14px] leading-relaxed text-luxury-muted">
                      {step.description}
                    </p>

                    {/* Step interaction link */}
                    <div className="pt-2">
                      <a
                        href="#booking"
                        className="inline-flex items-center space-x-1.5 text-[11px] font-sans font-bold tracking-widest text-luxury-text uppercase hover:text-luxury-glow transition-colors duration-300 group"
                      >
                        <span>Learn our approach</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
