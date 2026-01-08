import { motion } from "framer-motion";
import { Award, Globe, TrendingUp, Users, CheckCircle2, ArrowRight } from "lucide-react";
import tourTeamImage from "@/assets/safari-team.jpg"; // Use specific images
import dataTeamImage from "@/assets/data-team.jpg";

export const About = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <section id="about" className="py-24 space-y-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        
        {/* --- SECTION 1: TOURS (Text Left, Image Right) --- */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div {...fadeIn} className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h2 className="text-sm font-bold tracking-widest uppercase text-secondary">Expedition Excellence</h2>
              <h3 className="text-4xl md:text-5xl font-bold leading-tight italic font-serif">
                Authentic Safari <br />
                <span className="not-italic text-muted-foreground">Experiences</span>
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With over 30 years of local knowledge, our licensed operators provide more than just a tour; we offer a deep immersion into the heart of Africa’s wilderness.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-orange-50/50 border border-orange-100">
                <Globe className="w-8 h-8 text-orange-600 mb-3" />
                <h4 className="font-bold mb-1">Local Operations</h4>
                <p className="text-sm text-muted-foreground">Deeply rooted in the communities we visit.</p>
              </div>
              <div className="p-5 rounded-2xl bg-purple-50/50 border border-purple-100">
                <Users className="w-8 h-8 text-purple-600 mb-3" />
                <h4 className="font-bold mb-1">Expert Guides</h4>
                <p className="text-sm text-muted-foreground">Professionals with decades of field experience.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 relative"
          >
            <div className="absolute -inset-4 bg-secondary/10 rounded-[2rem] -rotate-2" />
            <img
              src={tourTeamImage}
              alt="Safari Team"
              className="relative rounded-[2rem] shadow-2xl z-10 aspect-[4/3] object-cover"
            />
          </motion.div>
        </div>

        {/* --- SECTION 2: DATA (Image Left, Text Right) --- */}
        <div className="grid lg:grid-cols-12 gap-12 items-center pt-24 md:pt-32">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 order-2 lg:order-1 relative"
          >
            <div className="absolute -inset-4 bg-accent/10 rounded-[2rem] rotate-2" />
            <img
              src={dataTeamImage}
              alt="Data Analytics Team"
              className="relative rounded-[2rem] shadow-2xl z-10 aspect-[4/3] object-cover"
            />
          </motion.div>

          <motion.div {...fadeIn} className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="space-y-4">
              <h2 className="text-sm font-bold tracking-widest uppercase text-accent">Statistical Precision</h2>
              <h3 className="text-4xl md:text-5xl font-bold leading-tight">
                Data-Driven <br />
                <span className="text-muted-foreground font-light italic">Insights</span>
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We bridge the gap between complex raw data and strategic decision-making. Our experts transform numbers into narratives that drive growth.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 p-4 rounded-xl border border-border hover:border-accent/50 transition-colors group">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-bold">30+ Years Experience</h4>
                  <p className="text-sm text-muted-foreground">Pioneers in Statistics & Economic evaluation.</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 rounded-xl border border-border hover:border-accent/50 transition-colors group">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold">Capacity Building</h4>
                  <p className="text-sm text-muted-foreground">Empowering organizations through technical training.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};