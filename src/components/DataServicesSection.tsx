import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BarChart3, Database, GraduationCap, ChevronRight, CheckCircle2 } from "lucide-react";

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
  return (
    <section id="data-services" className="relative py-24 bg-slate-950 text-white overflow-hidden rounded-[3rem]">
      {/* Background Tech Elements */}
      <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium mb-4"
          >
            <BarChart3 className="w-4 h-4" />
            <span>Analytical Excellence</span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Data & <span className="bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">Analytics Services</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Leveraging 30+ years of statistical expertise to solve complex organizational challenges.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {dataServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative group p-8 rounded-3xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm overflow-hidden"
            >
              {/* Card Glow */}
              <div className={`absolute -right-8 -top-8 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`} />
              
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} p-3 mb-6 shadow-lg shadow-black/50`}>
                <service.icon className="w-full h-full text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3 mb-8">
                {service.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    {feat}
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-slate-800 flex flex-col gap-3">
                <Button className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-12">
                  Request Consultation
                </Button>
                <button className="flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-white transition-colors py-2">
                  View Methodology <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};