import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Wildlife Photographer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      text: "The safari experience exceeded all expectations! The guides were incredibly knowledgeable and we saw all the Big Five. An unforgettable journey!",
      rating: 5,
      type: "safari",
    },
    {
      name: "Dr. Michael Chen",
      role: "Research Director",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
      text: "Their data analytics services transformed our research methodology. The training was comprehensive and the insights invaluable.",
      rating: 5,
      type: "data",
    },
    {
      name: "Emma Williams",
      role: "Adventure Traveler",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      text: "Gorilla trekking was the highlight of my life! Professional, safe, and absolutely magical. Thank you Ngenybor Ventures!",
      rating: 5,
      type: "safari",
    },
    {
      name: "Prof. James Ochieng",
      role: "University Dean",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      text: "Outstanding statistical capacity building program. Our faculty now has the skills to conduct world-class research.",
      rating: 5,
      type: "data",
    },
  ];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const nextTestimonial = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 6000);
    return () => clearInterval(interval);
  }, [nextTestimonial]);

  const current = testimonials[currentIndex];
  const isSafari = current.type === "safari";

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section className="py-24 bg-slate-50 overflow-hidden" id="testimonials">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            What Our <span className={isSafari ? "text-secondary" : "text-accent"}>Clients Say</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Real stories from our global community of adventurers and professionals.
          </p>
        </div>

        <div className="max-w-5xl mx-auto relative px-12">
          <div className="relative h-[450px] md:h-[350px] flex items-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.4 } }}
                className="absolute inset-0 grid md:grid-cols-12 gap-8 items-center bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-border/50"
              >
                {/* Background Pattern Overlay */}
                <div className={cn(
                  "absolute inset-0 opacity-[0.03] pointer-events-none rounded-[2.5rem]",
                  isSafari 
                    ? "[background-image:radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]" 
                    : "[background-image:linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] [background-size:24px_24px]"
                )} />

                {/* Profile Image */}
                <div className="md:col-span-4 flex justify-center relative">
                  <div className={cn(
                    "relative w-32 h-32 md:w-48 md:h-48 rounded-2xl overflow-hidden p-1 transition-colors duration-500",
                    isSafari ? "bg-secondary" : "bg-accent"
                  )}>
                    <img src={current.image} alt={current.name} className="w-full h-full object-cover rounded-xl" />
                  </div>
                  <Quote className={cn(
                    "absolute -bottom-4 -right-4 w-12 h-12 opacity-20",
                    isSafari ? "text-secondary" : "text-accent"
                  )} />
                </div>

                {/* Content */}
                <div className="md:col-span-8 text-center md:text-left space-y-6">
                  <div className="flex justify-center md:justify-start gap-1">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className={cn("w-5 h-5 fill-current", isSafari ? "text-secondary" : "text-accent")} />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl font-medium leading-relaxed italic text-slate-700">
                    "{current.text}"
                  </p>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">{current.name}</h4>
                    <p className="text-muted-foreground font-medium">{current.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 -right-4 flex justify-between pointer-events-none">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="h-12 w-12 rounded-full bg-white shadow-lg pointer-events-auto hover:bg-slate-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="h-12 w-12 rounded-full bg-white shadow-lg pointer-events-auto hover:bg-slate-50"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>

        {/* Progress Dots / Bar */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                index === currentIndex 
                  ? `w-12 ${isSafari ? 'bg-secondary' : 'bg-accent'}` 
                  : "w-3 bg-slate-200"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
};