import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Camera, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";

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
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="tours" className="mb-24">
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
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
          >
            <Card className="overflow-hidden hover:shadow-hover transition-smooth group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 text-sm">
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
                <Button className="flex-1">Learn More</Button>
                <Button
                  variant="outline"
                  className="flex-1 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
                  onClick={scrollToContact}
                >
                  Book Now
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
