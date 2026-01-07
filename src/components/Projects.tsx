import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Projects = () => {
  const [filter, setFilter] = useState<"all" | "tours" | "data">("all");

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

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.type === filter);

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-primary bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore our successful projects across safari tourism and data analytics
          </p>

          <div className="flex justify-center gap-2 flex-wrap">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              onClick={() => setFilter("all")}
              className={
                filter === "all"
                  ? "bg-primary hover:bg-primary-hover"
                  : ""
              }
            >
              All Projects
            </Button>
            <Button
              variant={filter === "tours" ? "default" : "outline"}
              onClick={() => setFilter("tours")}
              className={
                filter === "tours"
                  ? "bg-secondary hover:bg-secondary-hover text-secondary-foreground"
                  : ""
              }
            >
              Tours
            </Button>
            <Button
              variant={filter === "data" ? "default" : "outline"}
              onClick={() => setFilter("data")}
              className={
                filter === "data"
                  ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                  : ""
              }
            >
              Data Projects
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-hover transition-smooth group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge
                    variant="secondary"
                    className={
                      project.type === "tours"
                        ? "bg-secondary text-secondary-foreground"
                        : "bg-accent text-accent-foreground"
                    }
                  >
                    {project.type === "tours" ? "Safari Tour" : "Data Project"}
                  </Badge>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-semibold text-primary">{project.stats}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
