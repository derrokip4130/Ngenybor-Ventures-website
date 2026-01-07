import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BarChart3, Database, GraduationCap } from "lucide-react";

const dataServices = [
  {
    icon: GraduationCap,
    title: "Statistical Capacity Building",
    description:
      "Comprehensive workshops and training programs to enhance your team's analytical capabilities and statistical literacy.",
  },
  {
    icon: Database,
    title: "Data Management & Integration",
    description:
      "Professional data cleaning, integration, and database management services for reliable, actionable insights.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Visualization",
    description:
      "Advanced econometrics, interactive dashboards, and beautiful data visualizations that tell your story.",
  },
];

export const DataServicesSection = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="data-services" className="bg-muted/30 px-4 py-16 rounded-3xl">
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
    </section>
  );
};
