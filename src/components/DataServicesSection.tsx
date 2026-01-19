import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BarChart3, Database, GraduationCap, ChevronRight, CheckCircle2 } from "lucide-react";
import { DataServiceModal } from "./DataServiceModal";

const dataServices = [
  {
    icon: GraduationCap,
    title: "Statistical Capacity Building",
    description: "Comprehensive workshops to enhance team analytical literacy.",
    features: ["Custom Curriculum", "On-site Training", "Post-Training Support"],
    color: "from-blue-500 to-cyan-400"
  },
  {
    icon: Database,
    title: "Data Management & Integration",
    description: "Professional cleaning and database management for actionable insights.",
    features: ["ETL Pipelines", "Data Warehousing", "Quality Audits"],
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: BarChart3,
    title: "Analytics & Visualization",
    description: "Advanced econometrics and interactive dashboards that tell your story.",
    features: ["Predictive Modeling", "Real-time BI", "Interactive Reports"],
    color: "from-emerald-500 to-teal-400"
  },
];

export const DataServicesSection = () => {
  const [selectedService, setSelectedService] = useState<any | null>(null);

  return (
    <section id="data-services" className="relative py-24 bg-slate-950 text-white overflow-hidden rounded-[3rem]">
      <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />

      <div className="container relative z-10 mx-auto px-4">
        {/* header omitted */}

        <div className="grid lg:grid-cols-3 gap-8">
          {dataServices.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="relative group p-8 rounded-3xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm overflow-hidden"
            >
              {/* Card glow */}
              <div
                className={`absolute -right-8 -top-8 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`}
              />

              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} p-3 mb-6`}
              >
                <service.icon className="w-full h-full text-white" />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>

              {/* Description */}
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feat: string, i: number) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    {feat}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                className="w-full bg-accent hover:bg-accent/90 h-12 font-bold"
                onClick={() => setSelectedService(service)}
              >
                Request Consultation
              </Button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <DataServiceModal
            service={selectedService}
            onClose={() => setSelectedService(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};