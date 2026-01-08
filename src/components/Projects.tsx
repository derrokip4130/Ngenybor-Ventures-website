import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Layers, Map, Database, ArrowUpRight } from "lucide-react";

const projects = [
    {
      type: "tours",
      title: "Serengeti Expedition 2024",
      description: "Guided 50+ tourists through the great wildebeest migration",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop",
      stats: "50+ Satisfied Clients",
    },
    {
      type: "data",
      title: "National Health Analytics Dashboard",
      description: "Developed comprehensive health statistics platform for government agency",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      stats: "10M+ Data Points",
    },
    {
      type: "tours",
      title: "Gorilla Trekking Rwanda",
      description: "Exclusive mountain gorilla encounters in Volcanoes National Park",
      image: "https://images.unsplash.com/photo-1551522435-a13afa10f103?w=800&h=600&fit=crop",
      stats: "30+ Expeditions",
    },
    {
      type: "data",
      title: "Economic Impact Assessment",
      description: "Statistical analysis of tourism's impact on regional development",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      stats: "5 Countries Analyzed",
    },
    {
      type: "tours",
      title: "Maasai Cultural Immersion",
      description: "Authentic cultural experiences with Maasai communities",
      image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800&h=600&fit=crop",
      stats: "100+ Travelers",
    },
    {
      type: "data",
      title: "Statistical Capacity Training",
      description: "Trained 200+ professionals in advanced statistical methods",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=600&fit=crop",
      stats: "200+ Trained",
    },
  ];

export const Projects = () => {
  const [filter, setFilter] = useState<"all" | "tours" | "data">("all");

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.type === filter);

  return (
    <section id="projects" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        
        {/* Header & Filter Pill */}
        <div className="flex flex-col items-center mb-16 space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
              Impact in <span className="italic font-serif text-primary">Action</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From the heart of the savannah to the core of national databases.
            </p>
          </div>

          <div className="inline-flex p-1 bg-muted rounded-full border border-border relative">
            {["all", "tours", "data"].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type as any)}
                className={`relative z-10 px-6 py-2 text-sm font-medium capitalize transition-colors duration-300 ${
                  filter === type ? "text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {type === "all" ? "Everything" : type}
                {filter === type && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-primary rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style Grid */}
        <motion.div 
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="break-inside-avoid group relative rounded-3xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-500"
              >
                {/* Image & Type Overlay */}
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 opacity-40 group-hover:opacity-0 transition-opacity duration-500 ${
                    project.type === 'tours' ? 'bg-orange-900/20' : 'bg-blue-900/20'
                  }`} />
                  
                  <div className="absolute top-4 right-4">
                    <div className="p-2 rounded-full bg-white/90 backdrop-blur shadow-sm text-foreground">
                      {project.type === 'tours' ? <Map className="w-4 h-4" /> : <Database className="w-4 h-4" />}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors flex items-center justify-between">
                    {project.title}
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Stats Badge */}
                  <div className="pt-4 flex items-center justify-between border-t border-border/50">
                    <span className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Result</span>
                    <span className={`text-sm font-bold ${
                      project.type === 'tours' ? 'text-secondary' : 'text-accent'
                    }`}>
                      {project.stats}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
