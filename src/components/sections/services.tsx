"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, Activity, Flame, ShieldAlert, HeartPulse, Moon, ArrowUpRight, Droplet } from "lucide-react";

interface Service {
  id: number;
  title: string;
  category: string;
  description: string;
  icon: React.ReactNode;
  imageUrl: string;
}

// 3D Tilt Card Component
function TiltCard({ service }: { service: Service }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Motion values for smooth rotation
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Springs to smooth out mouse movement
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { damping: 25, stiffness: 200 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { damping: 25, stiffness: 200 });

  // Floating highlight effect inside card
  const glowX = useSpring(useTransform(x, [-0.5, 0.5], [0, 100]), { damping: 25, stiffness: 200 });
  const glowY = useSpring(useTransform(y, [-0.5, 0.5], [0, 100]), { damping: 25, stiffness: 200 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleScrollToBooking = () => {
    const bookingSection = document.querySelector("#booking");
    if (bookingSection) {
      (window as any).lenis?.scrollTo(bookingSection, { offset: -80 });
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="interactive-card relative h-[400px] rounded-3xl overflow-hidden glassmorphism p-6 flex flex-col justify-between group shadow-lg cursor-pointer transition-all duration-300 border-luxury-glow/10 hover:border-luxury-glow/30"
      onClick={handleScrollToBooking}
      data-cursor="DISCOVER"
    >
      {/* Background Image Zooming on hover */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-1000 ease-out scale-105 group-hover:scale-115 opacity-10 group-hover:opacity-20"
          style={{ backgroundImage: `url('${service.imageUrl}')` }}
        />
        {/* Soft vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark-green via-[#0b1110]/95 to-transparent" />
      </div>

      {/* Interactive Glowing Spotlight inside the card */}
      <motion.div
        className="absolute w-[200px] h-[200px] rounded-full bg-luxury-glow/5 blur-[60px] pointer-events-none -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${glowX.get()}%`,
          top: `${glowY.get()}%`,
        }}
      />

      {/* Decorative gradient border glow overlay on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-3xl border border-gradient-to-r from-luxury-glow/40 to-transparent" />

      {/* Top Details */}
      <div className="relative z-10 space-y-4" style={{ transform: "translateZ(30px)" }}>
        <div className="flex justify-between items-center">
          <span className="text-[10px] tracking-[0.2em] font-sans font-bold text-luxury-glow/85 uppercase">
            {service.category}
          </span>
          <div className="text-luxury-text/40 group-hover:text-luxury-glow transition-colors duration-300">
            <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-luxury-text mt-2 group-hover:text-glow">
          {service.title}
        </h3>
      </div>

      {/* Bottom details */}
      <div className="relative z-10 space-y-4 mt-auto" style={{ transform: "translateZ(20px)" }}>
        <p className="font-sans text-[13px] leading-relaxed text-luxury-muted group-hover:text-luxury-text/90 transition-colors duration-300">
          {service.description}
        </p>

        {/* Icon & CTA strip */}
        <div className="pt-4 border-t border-luxury-primary/20 flex items-center justify-between">
          <div className="p-2.5 rounded-xl bg-luxury-primary/30 text-luxury-glow border border-luxury-glow/10 group-hover:border-luxury-glow/30 transition-colors duration-500">
            {service.icon}
          </div>
          <span className="text-[10px] tracking-widest font-sans font-bold text-luxury-muted group-hover:text-luxury-glow uppercase transition-colors duration-300">
            View Details
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const services: Service[] = [
    {
      id: 1,
      category: "ENDOCRINOLOGY",
      title: "Diabetes & Glycemic Management",
      description: "Restoring mitochondrial response and insulin sensitivity using precision metabolism assays, personalized cellular micro-nutrients, and continuous bio-monitoring.",
      icon: <Activity className="w-5 h-5" />,
      imageUrl: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=600",
    },
    {
      id: 2,
      category: "HORMONAL OPTIMIZATION",
      title: "Bioidentical Hormone Balance",
      description: "Re-aligning endocrine balance with exact biological replicas. Designed for natural energy recovery, cognitive refinement, and structural density preservation.",
      icon: <Sparkles className="w-5 h-5" />,
      imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600",
    },
    {
      id: 3,
      category: "METABOLIC MEDICINE",
      title: "Weight & Cellular Optimization",
      description: "Moving beyond caloric deficits to optimize cellular output. Reshaping lipid pathways, restoring thyroid performance, and reinforcing muscular tissue synthesis.",
      icon: <Flame className="w-5 h-5" />,
      imageUrl: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=600",
    },
    {
      id: 4,
      category: "GASTROENTEROLOGY",
      title: "Gut Integrity & Digestive Care",
      description: "Repairing the intestinal mucosal barrier. Mapping microbiome diversities, addressing inflammatory responses, and optimizing nutrient absorption dynamics.",
      icon: <Droplet className="w-5 h-5" />,
      imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600",
    },
    {
      id: 5,
      category: "NEURO-RECOVERY",
      title: "Stress Resiliency & Biofeedback",
      description: "Calming nervous system hyperactivity. Using neuro-chemical assays, targeted adaptogenic support, and biofeedback mapping to restore cortisol harmony.",
      icon: <HeartPulse className="w-5 h-5" />,
      imageUrl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=600",
    },
    {
      id: 6,
      category: "SLEEP MEDICINE",
      title: "Circadian Rhythm & Sleep Therapy",
      description: "Renovating deep sleep cycles. Restoring nocturnal melatonin patterns and calming GABA systems for neurological cleansing and cell restoration.",
      icon: <Moon className="w-5 h-5" />,
      imageUrl: "https://images.unsplash.com/photo-1511295742364-92767fa62d9f?q=80&w=600",
    },
  ];

  return (
    <section id="services" className="relative py-24 md:py-32 bg-luxury-dark-green">
      {/* Background Radial Glow */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-luxury-glow/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="text-[10px] tracking-[0.3em] font-sans font-bold uppercase text-luxury-glow">
              SERVICES & CARE PATHWAYS
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-light leading-tight text-luxury-text text-glow">
              Our clinical fields of{" "}
              <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-luxury-glow via-luxury-text to-luxury-muted">
                excellence
              </span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="font-sans text-[13px] md:text-[14px] leading-relaxed text-luxury-muted border-l border-luxury-primary/30 pl-6">
              Our protocols merge state-of-the-art diagnostic biological markers with luxury therapeutic support to achieve systemic rejuvenation.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard service={service} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
