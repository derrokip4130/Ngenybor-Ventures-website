import { useState } from "react";
import { motion } from "framer-motion";
import { Compass, BarChart3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import safariHero from "@/assets/safari-hero.jpg";
import dataHero from "@/assets/data-hero.jpg";

export const Hero = () => {
  const [hoveredSide, setHoveredSide] = useState<"safari" | "data" | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative h-[calc(100vh-4rem)] overflow-hidden bg-background">
      {/* Central Tagline (Top) */}
      <div className="absolute top-12 left-0 right-0 z-20 text-center px-4 pointer-events-none">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg"
        >
          Empowering Capacity Through{" "}
          <span className="text-secondary">Data & Innovation</span>
        </motion.h1>
      </div>

      <div className="flex h-full w-full flex-col md:flex-row">
        {/* Safari Panel */}
        <motion.div
          onMouseEnter={() => setHoveredSide("safari")}
          onMouseLeave={() => setHoveredSide(null)}
          animate={{ flex: hoveredSide === "safari" ? 1.5 : hoveredSide === "data" ? 0.5 : 1 }}
          className="relative flex flex-1 items-end overflow-hidden transition-all duration-500 ease-in-out border-r border-white/10"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
            style={{ 
              backgroundImage: `url(${safariHero})`,
              transform: hoveredSide === "safari" ? "scale(1.05)" : "scale(1)" 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          
          <div className="relative z-10 p-8 md:p-16 w-full">
            <motion.div 
              layout
              className="max-w-md space-y-4 backdrop-blur-md bg-white/5 p-6 rounded-2xl border border-white/10"
            >
              <div className="flex items-center gap-3 text-secondary">
                <Compass className="w-8 h-8" />
                <span className="uppercase tracking-widest text-sm font-semibold">Adventure</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold text-white">Experience Africa's Wonder</h3>
              <p className="text-white/80">Unforgettable safari adventures led by 30-year veterans.</p>
              <Button
                size="lg"
                onClick={() => scrollToSection("tours")}
                className="group bg-secondary hover:bg-white text-black transition-all"
              >
                Explore Safaris <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Data Panel */}
        <motion.div
          onMouseEnter={() => setHoveredSide("data")}
          onMouseLeave={() => setHoveredSide(null)}
          animate={{ flex: hoveredSide === "data" ? 1.5 : hoveredSide === "safari" ? 0.5 : 1 }}
          className="relative flex flex-1 items-end overflow-hidden transition-all duration-500 ease-in-out"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
            style={{ 
              backgroundImage: `url(${dataHero})`,
              transform: hoveredSide === "data" ? "scale(1.05)" : "scale(1)" 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

          <div className="relative z-10 p-8 md:p-16 w-full">
            <motion.div 
              layout
              className="max-w-md space-y-4 backdrop-blur-md bg-white/5 p-6 rounded-2xl border border-white/10"
            >
              <div className="flex items-center gap-3 text-accent">
                <BarChart3 className="w-8 h-8" />
                <span className="uppercase tracking-widest text-sm font-semibold">Analytics</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold text-white">Empowering Through Data</h3>
              <p className="text-white/80">Statistical expertise to transform your organization.</p>
              <Button
                size="lg"
                onClick={() => scrollToSection("data-services")}
                className="group bg-accent hover:bg-white text-white hover:text-black transition-all"
              >
                Data Services <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Sub-tagline Footer */}
      <div className="absolute bottom-8 left-0 right-0 z-20 hidden md:block px-4 pointer-events-none">
        <p className="text-center text-white/60 max-w-2xl mx-auto italic">
          Bridging the gap between nature and technology through 30+ years of expertise.
        </p>
      </div>
    </section>
  );
};