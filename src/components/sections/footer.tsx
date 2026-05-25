"use client";

import { Send } from "lucide-react";
import Magnetic from "../magnetic";

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    (window as any).lenis?.scrollTo(0);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#080D0C] border-t border-luxury-primary/20 pt-20 pb-8 z-20">
      
      {/* Background spot glows */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-luxury-primary/5 blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-luxury-glow/3 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 space-y-16">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-6">
            <a
              href="#"
              onClick={handleScrollToTop}
              className="font-serif-luxury text-2xl font-light tracking-widest text-luxury-text text-glow inline-block"
            >
              AETHERA
            </a>
            <p className="font-sans text-[13px] leading-relaxed text-luxury-muted max-w-xs">
              A private medical sanctuary restoring cellular integrity and biological longevity through high-frequency medicine and diagnostics.
            </p>
            
            {/* Contact details */}
            <div className="space-y-1 text-[12px] font-sans text-luxury-muted">
              <p>concierge@aetherawellness.com</p>
              <p>+1 (800) 805-2244</p>
              <p>5th Avenue, New York, NY</p>
            </div>
          </div>

          {/* Directory Link Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-[10px] tracking-widest font-sans font-bold text-luxury-glow uppercase">
                CLINIC
              </h4>
              <ul className="space-y-2.5 text-[12px] font-sans text-luxury-muted">
                <li><a href="#story" className="hover:text-luxury-text transition-colors duration-300">Our Story</a></li>
                <li><a href="#services" className="hover:text-luxury-text transition-colors duration-300">Services</a></li>
                <li><a href="#experience" className="hover:text-luxury-text transition-colors duration-300">Testimonials</a></li>
                <li><a href="#booking" className="hover:text-luxury-text transition-colors duration-300">Consultation</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] tracking-widest font-sans font-bold text-luxury-glow uppercase">
                APOTHECARY
              </h4>
              <ul className="space-y-2.5 text-[12px] font-sans text-luxury-muted">
                <li><a href="#products" className="hover:text-luxury-text transition-colors duration-300">NAD+ Activator</a></li>
                <li><a href="#products" className="hover:text-luxury-text transition-colors duration-300">Hormone Balance</a></li>
                <li><a href="#products" className="hover:text-luxury-text transition-colors duration-300">Barrier Restore</a></li>
                <li><a href="#products" className="hover:text-luxury-text transition-colors duration-300">Apothecary Shop</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter subscription column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-[10px] tracking-widest font-sans font-bold text-luxury-glow uppercase">
              SUBSCRIBE TO DISPATCHES
            </h4>
            <p className="font-sans text-[12px] text-luxury-muted leading-relaxed">
              Receive medical research summaries and priority apothecary release notices.
            </p>
            
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center space-x-2 pt-2">
              <input
                type="email"
                required
                placeholder="Private Email Address"
                className="bg-[#0b1110] border border-luxury-glow/10 focus:border-luxury-glow/40 focus:outline-none rounded-full px-4 py-3 text-xs text-luxury-text w-full placeholder-luxury-muted/30 font-sans"
              />
              <Magnetic>
                <button
                  type="submit"
                  className="w-10 h-10 rounded-full bg-luxury-primary/30 border border-luxury-glow/20 flex items-center justify-center text-luxury-glow hover:bg-luxury-glow hover:text-luxury-bg transition-all duration-300"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </Magnetic>
            </form>
          </div>

        </div>

        {/* Footer strip bottom */}
        <div className="border-t border-luxury-primary/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          
          {/* Copyright */}
          <div className="text-[11px] font-sans text-luxury-muted tracking-wider">
            © {currentYear} Aethera Wellness & Healthcare. All Rights Reserved.
          </div>

          {/* Social icons */}
          <div className="flex space-x-4">
            <a
              href="#"
              className="w-8 h-8 rounded-full border border-luxury-glow/10 hover:border-luxury-glow/40 flex items-center justify-center text-luxury-muted hover:text-luxury-glow transition-all duration-300"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full border border-luxury-glow/10 hover:border-luxury-glow/40 flex items-center justify-center text-luxury-muted hover:text-luxury-glow transition-all duration-300"
              aria-label="Twitter"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full border border-luxury-glow/10 hover:border-luxury-glow/40 flex items-center justify-center text-luxury-muted hover:text-luxury-glow transition-all duration-300"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
