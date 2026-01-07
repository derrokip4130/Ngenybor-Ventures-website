import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, BarChart3, Database, GraduationCap, MapPin, Clock } from "lucide-react";
import package1 from "@/assets/safari-package-1.jpg";
import package2 from "@/assets/safari-package-2.jpg";
import package3 from "@/assets/safari-package-3.jpg";
import package4 from "@/assets/safari-package-4.jpg";

export const Services = () => {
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

  const dataServices = [
    {
      icon: GraduationCap,
      title: "Statistical Capacity Building",
      description: "Comprehensive workshops and training programs to enhance your team's analytical capabilities and statistical literacy.",
    },
    {
      icon: Database,
      title: "Data Management & Integration",
      description: "Professional data cleaning, integration, and database management services for reliable, actionable insights.",
    },
    {
      icon: BarChart3,
      title: "Analytics & Visualization",
      description: "Advanced econometrics, interactive dashboards, and beautiful data visualizations that tell your story.",
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-4">
        {/* Tours & Safaris */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <Camera className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Tours & <span className="text-secondary">Safaris</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Embark on unforgettable adventures through Africa's most spectacular landscapes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {safariPackages.map((pkg, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-hover transition-smooth group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center gap-2 text-sm mb-2">
                      <MapPin className="w-4 h-4" />
                      <span>{pkg.location}</span>
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{pkg.title}</CardTitle>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-1" />
                      {pkg.duration}
                    </div>
                  </div>
                  <CardDescription>{pkg.description}</CardDescription>
                </CardHeader>
                <CardFooter className="gap-2">
                  <Button className="flex-1 bg-primary hover:bg-primary-hover">
                    Learn More
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
                    onClick={scrollToContact}
                  >
                    Book Now
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Data & Analytics Services */}
        <div className="bg-muted/30 -mx-4 px-4 py-16 rounded-3xl">
          <div className="text-center mb-12">
            <BarChart3 className="w-12 h-12 text-accent mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Data & <span className="text-accent">Analytics Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transform your organization with professional data solutions and statistical expertise
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {dataServices.map((service, index) => (
              <Card key={index} className="hover:shadow-hover transition-smooth">
                <CardHeader>
                  <service.icon className="w-12 h-12 text-accent mb-4" />
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                    onClick={scrollToContact}
                  >
                    Request Consultation
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
