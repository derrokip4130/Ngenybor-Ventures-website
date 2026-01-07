import { Button } from "@/components/ui/button";
import safariHero from "@/assets/safari-hero.jpg";
import dataHero from "@/assets/data-hero.jpg";

export const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-[calc(100vh-4rem)] flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-0 items-stretch min-h-[600px]">
          {/* Safari Panel */}
          <div className="relative overflow-hidden rounded-l-2xl group">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${safariHero})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="relative h-full flex flex-col justify-end p-8 md:p-12 text-white">
              <div className="space-y-4">
                <h3 className="text-3xl md:text-4xl font-bold">
                  Experience Africa's Wonder
                </h3>
                <p className="text-lg text-white/90">
                  Discover unforgettable safari adventures with expert guides
                </p>
                <Button
                  size="lg"
                  onClick={() => scrollToSection("tours")}
                  className="bg-secondary hover:bg-secondary-hover text-secondary-foreground shadow-hover transition-smooth"
                >
                  Explore Safaris
                </Button>
              </div>
            </div>
          </div>

          {/* Data Analytics Panel */}
          <div className="relative overflow-hidden rounded-r-2xl group">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${dataHero})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="relative h-full flex flex-col justify-end p-8 md:p-12 text-white">
              <div className="space-y-4">
                <h3 className="text-3xl md:text-4xl font-bold">
                  Empowering Through Data
                </h3>
                <p className="text-lg text-white/90">
                  Transform your organization with cutting-edge analytics
                </p>
                <Button
                  size="lg"
                  onClick={() => scrollToSection("data-services")}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-hover transition-smooth"
                >
                  Explore Data Services
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="text-center mt-16 space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold">
            Empowering Capacity Through{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Data and Innovation
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Combining 30+ years of statistical expertise with world-class safari experiences,
            we bridge the gap between nature and technology.
          </p>
        </div>
      </div>
    </section>
  );
};
