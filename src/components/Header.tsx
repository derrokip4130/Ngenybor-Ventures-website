import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Ngenybor Ventures
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Button variant="ghost" onClick={() => scrollToSection("home")}>
              Home
            </Button>
            <Button variant="ghost" onClick={() => scrollToSection("about")}>
              About
            </Button>
            <Button variant="ghost" onClick={() => scrollToSection("tours")}>
              Tours
            </Button>
            <Button variant="ghost" onClick={() => scrollToSection("data-services")}>
              Data Services
            </Button>
            <Button variant="ghost" onClick={() => scrollToSection("projects")}>
              Projects
            </Button>
            <Button variant="ghost" onClick={() => scrollToSection("contact")}>
              Contact
            </Button>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-2">
            <Button
              onClick={() => scrollToSection("tours")}
              className="bg-primary hover:bg-primary-hover text-primary-foreground transition-smooth"
            >
              Explore Safaris
            </Button>
            <Button
              onClick={() => scrollToSection("data-services")}
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-smooth"
            >
              Data Services
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start" onClick={() => scrollToSection("home")}>
              Home
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => scrollToSection("about")}>
              About
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => scrollToSection("tours")}>
              Tours
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => scrollToSection("data-services")}>
              Data Services
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => scrollToSection("projects")}>
              Projects
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => scrollToSection("contact")}>
              Contact
            </Button>

            <div className="pt-2 space-y-2">
              <Button
                onClick={() => scrollToSection("tours")}
                className="w-full bg-primary hover:bg-primary-hover text-primary-foreground"
              >
                Explore Safaris
              </Button>
              <Button
                onClick={() => scrollToSection("data-services")}
                variant="outline"
                className="w-full border-accent text-accent"
              >
                Data Services
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
