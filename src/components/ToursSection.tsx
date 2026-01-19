import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Camera, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { TourModal } from "./TourModal"

import package1 from "@/assets/safari-package-1.jpg";
import package2 from "@/assets/safari-package-2.jpg";
import package3 from "@/assets/safari-package-3.jpg";
import package4 from "@/assets/safari-package-4.jpg";

const safariPackages = [
  {
    image: package1,
    title: "Classic Safari Experience",
    duration: "7 Days",
    description: "Witness the Big Five in their natural habitat with expert guides",
    location: "Serengeti & Ngorongoro",
  },
  {
    image: package2,
    title: "Wildlife & Culture",
    duration: "10 Days",
    description: "Combine wildlife viewing with authentic cultural experiences",
    location: "Maasai Mara",
  },
  {
    image: package3,
    title: "Great Migration",
    duration: "5 Days",
    description: "Experience the spectacular wildebeest migration",
    location: "Serengeti",
  },
  {
    image: package4,
    title: "Mountain Gorillas",
    duration: "6 Days",
    description: "Trek through misty mountains to meet endangered gorillas",
    location: "Rwanda",
  },
];

export const ToursSection = () => {
  const [selectedTour, setSelectedTour] = useState<any | null>(null);
  return (
    <section id="tours" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-secondary font-bold tracking-widest uppercase text-sm mb-4"
            >
              <Camera className="w-5 h-5" />
              <span>Curated Expeditions</span>
            </motion.div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter italic font-serif">
              Unrivaled <span className="text-secondary not-italic">Safaris</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-sm">
            Hand-picked adventures designed for the discerning traveler seeking authentic African wonder.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {safariPackages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer shadow-xl"
            >
              {/* Background Image */}
              <motion.img
                src={pkg.image}
                alt={pkg.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              
              {/* Top Tags */}
              <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-medium border border-white/30">
                  {pkg.location}
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 transition-transform duration-500 transform translate-y-4 group-hover:translate-y-0">
                <div className="flex items-center gap-2 text-secondary-foreground/80 text-sm mb-2">
                  <Clock className="w-4 h-4 text-secondary" />
                  <span className="text-white/90">{pkg.duration}</span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 leading-tight group-hover:text-secondary transition-colors">
                  {pkg.title}
                </h3>

                {/* Hidden description revealed on hover */}
                <p className="text-white/70 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mb-6">
                  {pkg.description}
                </p>

                <Button
                  onClick={() => setSelectedTour(pkg)}
                  className="w-full bg-white text-black hover:bg-secondary hover:text-white"
                >
                  Explore Expedition <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {selectedTour && (
          <TourModal
            tour={selectedTour}
            onClose={() => setSelectedTour(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
