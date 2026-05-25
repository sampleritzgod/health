"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Magnetic from "./magnetic";

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-[49] pointer-events-auto">
      <Magnetic>
        <motion.a
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 3.5,
          }}
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#1E4D3D] hover:bg-[#255e4a] text-luxury-glow border border-luxury-glow/30 shadow-[0_10px_30px_rgba(30,77,61,0.4)] transition-colors duration-300 group"
          data-cursor="CHAT"
        >
          {/* Pulsing ring */}
          <span className="absolute inset-0 rounded-full border border-luxury-glow/40 animate-ping opacity-30 group-hover:opacity-60" />

          {/* SVG WhatsApp alternative or custom MessageCircle luxury icon */}
          <MessageCircle className="w-6 h-6 text-luxury-text transition-transform duration-300 group-hover:scale-110" />

          {/* Text Tooltip (Luxury sliding reveal) */}
          <div className="absolute right-16 top-1/2 -translate-y-1/2 glassmorphism border-luxury-glow/20 px-3.5 py-1.5 rounded-md pointer-events-none opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap hidden sm:block">
            <span className="text-[10px] tracking-widest font-sans font-semibold text-luxury-text uppercase">
              Speak with Concierge
            </span>
          </div>
        </motion.a>
      </Magnetic>
    </div>
  );
}
