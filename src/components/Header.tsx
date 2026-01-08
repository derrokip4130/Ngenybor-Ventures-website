import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Compass, BarChart3, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Handle Scroll Effects
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Basic Intersection Observer Logic
      const sections = ["home", "about", "tours", "data-services", "projects", "contact"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 300) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Expeditions", id: "tours", icon: Compass },
    { name: "Analytics", id: "data-services", icon: BarChart3 },
    { name: "Portfolio", id: "projects" },
    { name: "Testimonials", id: "testimonials" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled 
          ? "h-16 bg-background/80 backdrop-blur-md border-b border-border shadow-sm" 
          : "h-20 bg-transparent"
      )}
    >
      <div className="container mx-auto h-full px-4 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center cursor-pointer group" 
          onClick={() => scrollToSection("home")}
        >
          <span className="text-xl md:text-2xl font-black tracking-tighter">
            NGENYBOR<span className="text-primary group-hover:text-accent transition-colors">VENTURES</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-muted/50 p-1 rounded-full border border-border/50">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={cn(
                "relative px-4 py-1.5 text-sm font-medium transition-colors rounded-full",
                activeSection === link.id ? "text-white" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span className="relative z-10 flex items-center gap-2">
                {link.name}
              </span>
              {activeSection === link.id && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-primary rounded-full shadow-md"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => scrollToSection("contact")}
            className="hover:bg-accent/10 hover:text-accent"
          >
            Contact
          </Button>
          <Button 
            size="sm" 
            onClick={() => scrollToSection("tours")}
            className="bg-secondary text-secondary-foreground hover:scale-105 transition-transform"
          >
            Book Safari
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-40 bg-background lg:hidden pt-24 px-6 flex flex-col gap-6"
          >
            {navLinks.map((link, i) => (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-3xl font-bold text-left border-b border-border pb-4 flex justify-between items-center"
              >
                {link.name}
                <ChevronDown className="-rotate-90 text-muted-foreground" />
              </motion.button>
            ))}
            <div className="mt-auto pb-12 space-y-4">
              <Button className="w-full h-14 text-lg bg-secondary">Explore Safaris</Button>
              <Button variant="outline" className="w-full h-14 text-lg border-accent text-accent">Data Services</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};