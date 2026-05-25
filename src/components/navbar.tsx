"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Our Story", href: "#story" },
    { name: "Services", href: "#services" },
    { name: "Experience", href: "#experience" },
    { name: "Apothecary", href: "#products" },
    { name: "Insights", href: "#insights" },
  ];

  // Helper to scroll to section smoothly using Lenis
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (href === "#") {
      (window as any).lenis?.scrollTo(0);
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      (window as any).lenis?.scrollTo(element, { offset: -80 });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-4 md:px-8 py-4 ${
          scrolled ? "pt-4" : "pt-6"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto rounded-full transition-all duration-500 flex items-center justify-between px-6 py-3 md:px-8 ${
            scrolled
              ? "glassmorphism shadow-[0_10px_30px_rgba(8,13,12,0.5)] border-luxury-glow/15 py-3.5"
              : "bg-transparent border-transparent"
          }`}
        >
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleScrollTo(e, "#")}
            className="flex items-center space-x-2 group focus:outline-none"
          >
            <span className="font-serif-luxury text-xl md:text-2xl font-light tracking-widest text-luxury-text text-glow transition-all duration-300 group-hover:text-luxury-glow">
              AETHERA
            </span>
          </a>

          {/* Navigation Links - Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="font-sans text-[13px] font-medium tracking-wider uppercase text-luxury-muted hover:text-luxury-text transition-colors duration-300 relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-luxury-glow transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA & Mobile trigger */}
          <div className="flex items-center space-x-4">
            {/* Desktop Consultation CTA */}
            <a
              href="#booking"
              onClick={(e) => handleScrollTo(e, "#booking")}
              className="hidden sm:flex items-center space-x-2 text-[11px] font-sans font-bold tracking-widest uppercase bg-gradient-to-r from-luxury-primary to-[#163b2f] hover:from-[#255e4a] hover:to-luxury-primary text-luxury-text px-5 py-2.5 rounded-full border border-luxury-glow/20 shadow-lg shadow-luxury-primary/20 transition-all duration-300 group relative overflow-hidden"
            >
              <span className="relative z-10">Reserve consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 relative z-10" />
              <div className="absolute inset-0 bg-luxury-glow opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            </a>

            {/* Mobile Hamburger menu icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 rounded-full glassmorphism text-luxury-text border-luxury-glow/20 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 bg-[#080D0C]/98 z-40 lg:hidden flex flex-col justify-center px-8 md:px-16"
          >
            {/* Background Accent Gradients */}
            <div className="absolute top-[20%] left-[-10%] w-[300px] h-[300px] rounded-full bg-luxury-primary/20 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[20%] right-[-10%] w-[300px] h-[300px] rounded-full bg-luxury-glow/10 blur-[100px] pointer-events-none" />

            <div className="flex flex-col space-y-6 md:space-y-8 relative z-10">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                  className="font-serif-luxury text-3xl md:text-5xl font-light text-luxury-text hover:text-luxury-glow transition-all duration-300"
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08, duration: 0.5 }}
                className="pt-8 border-t border-luxury-primary/30"
              >
                <a
                  href="#booking"
                  onClick={(e) => handleScrollTo(e, "#booking")}
                  className="inline-flex items-center space-x-3 text-[12px] font-sans font-bold tracking-widest uppercase bg-luxury-primary text-luxury-text px-8 py-4 rounded-full border border-luxury-glow/20"
                >
                  <span>Reserve Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
