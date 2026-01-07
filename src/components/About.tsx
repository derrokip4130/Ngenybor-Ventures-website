import { Award, TrendingUp, Users, Globe } from "lucide-react";
import teamImage from "@/assets/team-about.jpg";

export const About = () => {
  const highlights = [
    {
      icon: Award,
      title: "30+ Years Experience",
      description: "Proven expertise in Statistics & Economics",
    },
    {
      icon: Globe,
      title: "Professional Safari Operations",
      description: "Licensed tour operators with deep local knowledge",
    },
    {
      icon: TrendingUp,
      title: "Data-Driven Solutions",
      description: "Cutting-edge analytics and capacity building",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Diverse professionals across multiple disciplines",
    },
  ];

  return (
    <section id="about" className="py-24 mt-24 bg-muted/30 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">
                About{" "}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Ngenybor Ventures
                </span>
              </h2>
              <p className="text-lg text-muted-foreground">
                We are a unique organization that bridges two worlds: the natural beauty of
                African safaris and the precision of data analytics.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">Our Mission</h3>
              <p className="text-muted-foreground">
                To empower individuals and organizations through exceptional safari experiences
                and data-driven insights, fostering sustainable growth and capacity building.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the leading provider of integrated safari and analytics services,
                creating lasting impact through innovation and excellence.
              </p>
            </div>
          </div>

          <div className="relative">
            <img
              src={teamImage}
              alt="Ngenybor Ventures Team"
              className="rounded-2xl shadow-elegant w-full h-auto"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-card shadow-elegant hover:shadow-hover transition-smooth border border-border"
            >
              <highlight.icon className="w-12 h-12 text-primary mb-4" />
              <h4 className="text-xl font-semibold mb-2">{highlight.title}</h4>
              <p className="text-muted-foreground">{highlight.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
