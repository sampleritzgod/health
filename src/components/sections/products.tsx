"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ShoppingBag, Check } from "lucide-react";
import Magnetic from "../magnetic";

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: string;
  imageUrl: string;
}

export default function Products() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [addedItems, setAddedItems] = useState<Record<number, boolean>>({});
  const [width, setWidth] = useState(0);

  const products: Product[] = [
    {
      id: 1,
      name: "Cellular NAD+ Activator",
      category: "MITOCHONDRIAL ENERGY",
      description: "Clinical co-enzyme complex designed to stimulate sirtuin pathways, rebuild cellular energy stores, and extend cell life cycle.",
      price: "$145.00",
      imageUrl: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=400&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Endocrine Harmony Elixir",
      category: "HORMONAL & ADRENAL",
      description: "High-grade adaptogenic botanical tincture formulated to calm the sympathetic nervous system and harmonize adrenal output.",
      price: "$95.00",
      imageUrl: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=400&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Nootropic Focus Blueprint",
      category: "COGNITIVE ARCHITECTURE",
      description: "Synergistic peptide and lipid compound formulated to stimulate synaptic growth, improve memory consolidation, and clear brain fog.",
      price: "$120.00",
      imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Synbiotic Barrier Restore",
      category: "INTESTINAL HEALTH",
      description: "Spore-forming clinical probiotic designed to pass gastric acid unharmed and repair cellular tight-junction gaps in the gut wall.",
      price: "$110.00",
      imageUrl: "https://images.unsplash.com/photo-1626716493137-b67fe9501e76?q=80&w=400&auto=format&fit=crop",
    },
    {
      id: 5,
      name: "Chronos Delta Liposomal",
      category: "CIRCADIAN CYCLE",
      description: "Sublingual lipid-bound sleep catalyst protecting natural sleep cycles, helping clear metabolic waste, and restoring melatonin rhythm.",
      price: "$85.00",
      imageUrl: "https://images.unsplash.com/photo-1550572017-ed911689b112?q=80&w=400&auto=format&fit=crop",
    },
  ];

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
  }, []);

  const handleAddToCart = (id: number) => {
    setAddedItems((prev) => ({ ...prev, [id]: true }));
    
    // Reset add state after 2 seconds
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [id]: false }));
    }, 2000);
  };

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: -320,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: 320,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="products" className="relative py-24 md:py-32 bg-luxury-dark-green">
      {/* Glow blobs */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-luxury-primary/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-luxury-glow/3 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="text-[10px] tracking-[0.3em] font-sans font-bold uppercase text-luxury-glow">
              CELLULAR CLINICAL APOTHECARY
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-light leading-tight text-luxury-text text-glow">
              Premium formulas for{" "}
              <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-luxury-glow via-luxury-text to-luxury-muted">
                biological support
              </span>
            </h2>
          </div>

          {/* Navigation Buttons */}
          <div className="flex space-x-3 self-end">
            <button
              onClick={scrollLeft}
              className="w-12 h-12 rounded-full border border-luxury-glow/20 flex items-center justify-center text-luxury-text hover:bg-luxury-primary/30 hover:border-luxury-glow/40 transition-all duration-300"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollRight}
              className="w-12 h-12 rounded-full border border-luxury-glow/20 flex items-center justify-center text-luxury-text hover:bg-luxury-primary/30 hover:border-luxury-glow/40 transition-all duration-300"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Draggable Wrapper */}
        <div
          ref={carouselRef}
          className="overflow-x-auto scrollbar-hide flex space-x-6 pb-8 snap-x snap-mandatory cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: "none" }}
        >
          {products.map((product) => {
            const isAdded = addedItems[product.id];

            return (
              <div
                key={product.id}
                className="w-[280px] sm:w-[350px] flex-shrink-0 snap-start glassmorphism rounded-3xl p-6 flex flex-col justify-between group border-luxury-glow/10 hover:border-luxury-glow/25 transition-all duration-300 relative shadow-xl"
              >
                {/* Product Image Holder */}
                <div className="h-[200px] w-full rounded-2xl overflow-hidden bg-luxury-dark-green border border-luxury-primary/20 relative mb-6">
                  {/* Subtle scale zoom */}
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110 opacity-70 group-hover:opacity-90"
                    style={{ backgroundImage: `url('${product.imageUrl}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d0c]/40 to-transparent" />
                </div>

                {/* Info */}
                <div className="space-y-3 flex-grow">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] tracking-widest font-sans font-bold text-luxury-glow uppercase">
                      {product.category}
                    </span>
                    <span className="text-sm font-sans font-bold text-luxury-text">
                      {product.price}
                    </span>
                  </div>

                  <h3 className="font-serif-luxury text-xl font-normal text-luxury-text group-hover:text-glow transition-all duration-300">
                    {product.name}
                  </h3>

                  <p className="font-sans text-[12px] leading-relaxed text-luxury-muted group-hover:text-luxury-text/80 transition-colors duration-300">
                    {product.description}
                  </p>
                </div>

                {/* CTA Buy Strip */}
                <div className="mt-6 pt-4 border-t border-luxury-primary/20 flex items-center justify-between">
                  <span className="text-[10px] text-luxury-muted font-sans font-bold uppercase tracking-widest">
                    In Stock
                  </span>

                  <Magnetic>
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      className={`flex items-center space-x-2 text-[10px] font-sans font-bold tracking-widest uppercase px-4 py-2.5 rounded-full border transition-all duration-300 ${
                        isAdded
                          ? "bg-luxury-glow border-luxury-glow text-luxury-bg font-bold"
                          : "bg-transparent border-luxury-glow/30 hover:border-luxury-glow text-luxury-text"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add to shelf</span>
                        </>
                      )}
                    </button>
                  </Magnetic>
                </div>
              </div>
            );
          })}
        </div>

        {/* Small Drag hint */}
        <div className="text-center mt-6">
          <span className="text-[9px] tracking-widest font-sans font-semibold text-luxury-muted uppercase">
            * Drag horizontally or use buttons to navigate
          </span>
        </div>

      </div>
    </section>
  );
}
