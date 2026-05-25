"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Article {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  imageUrl: string;
}

export default function Insights() {
  const articles: Article[] = [
    {
      id: 1,
      category: "GENETICS & EPIGENETICS",
      title: "The Cellular Clock: Decoding Epigenetic Age Reversal",
      excerpt: "An in-depth exploration of DNA methylation mapping, sirtuin pathways, and clinical developments in cellular lifespan restoration.",
      readTime: "8 min read",
      date: "May 2026",
      imageUrl: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=600",
    },
    {
      id: 2,
      category: "MITOCHONDRIAL SCIENCE",
      title: "Combating Cellular Fatigue: Mitochondrial Restoration Guide",
      excerpt: "How modern high-stress lifestyles deplete adenosine triphosphate (ATP) production, and the exact micronutrient stacks that replenish it.",
      readTime: "6 min read",
      date: "April 2026",
      imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=600",
    },
    {
      id: 3,
      category: "ENDOCRINE PROTOCOLS",
      title: "Hormonal Harmony: Reclaiming receptor sensitivity",
      excerpt: "Analyzing biological endocrine decline. A clinical review of bioidentical hormone replacement therapies and structural bone health.",
      readTime: "11 min read",
      date: "March 2026",
      imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600",
    },
  ];

  return (
    <section id="insights" className="relative py-24 md:py-32 bg-luxury-dark-green">
      {/* Background spotlights */}
      <div className="absolute top-[30%] left-[20%] w-[350px] h-[350px] bg-luxury-glow/3 blur-[90px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[350px] h-[350px] bg-luxury-primary/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Title */}
        <div className="max-w-3xl mb-16 md:mb-24 space-y-4">
          <span className="text-[10px] tracking-[0.3em] font-sans font-bold uppercase text-luxury-glow">
            CURATED LITERATURE & ESSAYS
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-light leading-tight text-luxury-text text-glow">
            Wellness insights & clinical{" "}
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-luxury-glow via-luxury-text to-luxury-muted">
              dispatches
            </span>
          </h2>
        </div>

        {/* Magazine-inspired editorial layout list */}
        <div className="border-t border-luxury-primary/30 divide-y divide-luxury-primary/20">
          {articles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group cursor-pointer relative overflow-hidden"
              data-cursor="READ"
            >
              {/* Absolute background color hover reveal */}
              <div className="absolute inset-0 bg-luxury-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none" />

              {/* Col 1: Metas */}
              <div className="lg:col-span-3 space-y-2 relative z-10">
                <span className="text-[9px] tracking-widest font-sans font-bold text-luxury-glow uppercase block">
                  {article.category}
                </span>
                <div className="flex items-center space-x-3 text-[11px] text-luxury-muted font-sans font-medium">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>
              </div>

              {/* Col 2: Title and description */}
              <div className="lg:col-span-6 space-y-3 relative z-10">
                <h3 className="font-serif-luxury text-2xl md:text-3xl font-light text-luxury-text group-hover:text-glow transition-all duration-300">
                  {article.title}
                </h3>
                <p className="font-sans text-[13px] leading-relaxed text-luxury-muted group-hover:text-luxury-text/80 transition-colors duration-300">
                  {article.excerpt}
                </p>
              </div>

              {/* Col 3: Visual reveal on desktop / Always visible thumbnail on mobile */}
              <div className="lg:col-span-3 flex justify-between items-center relative z-10">
                <div className="w-24 h-16 md:w-32 md:h-20 rounded-xl overflow-hidden border border-luxury-primary/20 bg-luxury-dark-green relative shadow-md">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-90"
                    style={{ backgroundImage: `url('${article.imageUrl}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d0c]/30 to-transparent" />
                </div>
                <div className="w-10 h-10 rounded-full border border-luxury-glow/10 group-hover:border-luxury-glow/40 flex items-center justify-center text-luxury-muted group-hover:text-luxury-glow transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

            </motion.article>
          ))}
        </div>

        {/* Bottom CTA block */}
        <div className="text-center pt-16 border-t border-luxury-primary/30">
          <button className="inline-flex items-center space-x-2 text-[10px] font-sans font-bold tracking-widest text-luxury-muted hover:text-luxury-glow uppercase transition-colors duration-300">
            <span>Access Complete Archives</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
