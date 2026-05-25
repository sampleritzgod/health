"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Quote, ArrowLeft, ArrowRight, Award, Star } from "lucide-react";

// Counter Hook for animated numbers
function Counter({ value, suffix = "", duration = 1.5 }: { value: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const end = value;
    const totalSteps = 60 * duration;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      const progress = stepCount / totalSteps;
      // Easing out quadratic
      const easeProgress = progress * (2 - progress);
      const current = Math.min(end, Math.round(start + easeProgress * (end - start)));
      
      setCount(current);

      if (stepCount >= totalSteps) {
        clearInterval(timer);
        setCount(end);
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [value, duration, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// Testimonials data
interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  location: string;
  avatarUrl: string;
}

export default function Experience() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      quote: "My cognitive clarity and physical stamina have returned to levels I hadn't felt in fifteen years. The diagnostics alone were a revelation, but the bespoke therapy plan is what truly changed my biological trajectory.",
      name: "Victoria Sterling",
      role: "Managing Partner, Sterling & Co.",
      location: "London & New York",
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
    },
    {
      id: 2,
      quote: "Unlike traditional medicine, which just looks at normal reference ranges, Aethera designs for optimal performance. The continuous blood mapping and customized cellular infusions have given me back my vitality.",
      name: "Charles DuPont",
      role: "Technology Founder",
      location: "San Francisco",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
    },
    {
      id: 3,
      quote: "Aethera is a sanctuary. They treated my chronic adrenal fatigue and digestive issues with a level of scientific rigor and luxury care I didn't think existed. It's an investment in my longevity.",
      name: "Alessia Moretti",
      role: "Creative Director",
      location: "Milan",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200",
    },
  ];

  const handleNext = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Move a soft glowing orb around the container based on mouse movement
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setGlowPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative py-24 md:py-32 bg-luxury-bg overflow-hidden"
    >
      {/* Dynamic Mouse Following Glow Spot */}
      <div
        className="absolute w-[350px] h-[350px] bg-luxury-glow/3 blur-[90px] rounded-full pointer-events-none transition-all duration-300 hidden lg:block -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${glowPos.x}px`,
          top: `${glowPos.y}px`,
        }}
      />

      {/* Floating ambient glow blobs */}
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-luxury-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[450px] h-[450px] rounded-full bg-luxury-glow/4 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Title */}
        <div className="max-w-3xl mb-16 md:mb-24 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold uppercase text-luxury-glow">
            THE AETHERA EXPERIENCE
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-light leading-tight text-luxury-text text-glow">
            Evidence of clinical{" "}
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-luxury-glow via-luxury-text to-luxury-muted">
              transformation
            </span>
          </h2>
        </div>

        {/* Section Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Testimonial Slider */}
          <div className="lg:col-span-7 glassmorphism p-8 md:p-12 rounded-3xl relative min-h-[450px] flex flex-col justify-between shadow-2xl border-luxury-glow/15">
            {/* Top quote icon */}
            <div className="flex justify-between items-start mb-8">
              <div className="p-3.5 rounded-2xl bg-luxury-primary/30 text-luxury-glow border border-luxury-glow/10">
                <Quote className="w-6 h-6" />
              </div>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-luxury-glow text-luxury-glow" />
                ))}
              </div>
            </div>

            {/* Quote content animation */}
            <div className="my-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="space-y-6"
                >
                  <p className="font-serif-luxury text-xl sm:text-2xl md:text-3xl font-light leading-relaxed text-luxury-text text-glow">
                    "{testimonials[activeTestimonial].quote}"
                  </p>
                  
                  {/* Author detail */}
                  <div className="flex items-center space-x-4 pt-4 border-t border-luxury-primary/20">
                    <div
                      className="w-12 h-12 rounded-full bg-cover bg-center border border-luxury-glow/30"
                      style={{ backgroundImage: `url('${testimonials[activeTestimonial].avatarUrl}')` }}
                    />
                    <div>
                      <h4 className="font-sans text-[14px] font-bold text-luxury-text">
                        {testimonials[activeTestimonial].name}
                      </h4>
                      <p className="font-sans text-[11px] tracking-wider uppercase text-luxury-glow">
                        {testimonials[activeTestimonial].role}
                      </p>
                      <p className="font-sans text-[10px] text-luxury-muted">
                        {testimonials[activeTestimonial].location}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Slider Nav */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-luxury-primary/10">
              <span className="text-[10px] font-sans font-bold tracking-widest text-luxury-muted">
                0{activeTestimonial + 1} / 0{testimonials.length}
              </span>
              <div className="flex space-x-2">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full border border-luxury-glow/20 flex items-center justify-center text-luxury-text hover:bg-luxury-primary/30 hover:border-luxury-glow/40 transition-all duration-300"
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full border border-luxury-glow/20 flex items-center justify-center text-luxury-text hover:bg-luxury-primary/30 hover:border-luxury-glow/40 transition-all duration-300"
                  aria-label="Next testimonial"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Staggered Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 relative">
            {/* Cell Age Shift Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="glassmorphism p-6 rounded-3xl space-y-4 border-luxury-glow/10 shadow-lg"
            >
              <span className="text-[9px] tracking-widest font-sans font-bold text-luxury-muted uppercase block">
                CELL AGE BIOMARKERS
              </span>
              <div className="font-serif-luxury text-4xl sm:text-5xl font-light text-luxury-glow">
                -<Counter value={7} suffix=".4" />
              </div>
              <p className="font-sans text-[11px] text-luxury-muted leading-relaxed">
                Average biological age reversal achieved within 12 months.
              </p>
            </motion.div>

            {/* Satisfaction Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="glassmorphism p-6 rounded-3xl mt-6 space-y-4 border-luxury-glow/10 shadow-lg"
            >
              <span className="text-[9px] tracking-widest font-sans font-bold text-luxury-muted uppercase block">
                CLIENT SATISFACTION
              </span>
              <div className="font-serif-luxury text-4xl sm:text-5xl font-light text-luxury-glow">
                <Counter value={98} suffix=".6%" />
              </div>
              <p className="font-sans text-[11px] text-luxury-muted leading-relaxed">
                Client retention score across continuous care structures.
              </p>
            </motion.div>

            {/* Diagnostic Markers Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="glassmorphism p-6 rounded-3xl space-y-4 border-luxury-glow/10 shadow-lg"
            >
              <span className="text-[9px] tracking-widest font-sans font-bold text-luxury-muted uppercase block">
                DIAGNOSTICS TRACKED
              </span>
              <div className="font-serif-luxury text-4xl sm:text-5xl font-light text-luxury-glow">
                <Counter value={140} suffix="+" />
              </div>
              <p className="font-sans text-[11px] text-luxury-muted leading-relaxed">
                Cellular biomarkers mapped during onboarding diagnostic runs.
              </p>
            </motion.div>

            {/* Premium Badging Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="glassmorphism p-6 rounded-3xl mt-6 space-y-4 border-luxury-glow/10 shadow-lg flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="text-[9px] tracking-widest font-sans font-bold text-luxury-muted uppercase block">
                  CLINICAL ACCREDITATION
                </span>
                <div className="flex items-center space-x-2 text-luxury-glow pt-1">
                  <Award className="w-6 h-6" />
                  <span className="font-serif-luxury text-xl font-normal text-luxury-text">
                    A+ Standard
                  </span>
                </div>
              </div>
              <p className="font-sans text-[11px] text-luxury-muted leading-relaxed">
                Accredited bio-diagnostics and state licensed medical practitioners.
              </p>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
