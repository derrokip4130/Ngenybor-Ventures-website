import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, Send, Compass, Database, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";
import { cn } from "@/lib/utils";

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

console.log(serviceId)

export const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    serviceType: "other",
    message: "",
  });

  const isData = formData.serviceType === "data";
  const isSafari = formData.serviceType === "safari";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await emailjs.send(serviceId, templateId, { ...formData }, publicKey);
      toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
      setFormData({ name: "", email: "", serviceType: "other", message: "" });
    } catch (error) {
      toast({ title: "Error", description: "Submission failed.", variant: "destructive" });
    }
  };

  return (
    <section id="contact" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Start Your <span className={cn("transition-colors duration-500", isSafari ? "text-secondary" : isData ? "text-accent" : "text-primary")}>Next Chapter</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Whether you're planning an expedition or a digital transformation, our team is ready to assist.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start max-w-7xl mx-auto">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
              <h3 className="text-2xl font-bold mb-8">Ngenybor Headquarters</h3>
              
              <div className="space-y-6">
                {[
                  { icon: MapPin, label: "Location", val: "Nairobi, Kenya | East Africa" },
                  { icon: Phone, label: "Direct Line", val: "+254 7XX XXX XXX" },
                  { icon: Mail, label: "Official Email", val: "info@ngenybor.com" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold text-slate-400">{item.label}</p>
                      <p className="text-slate-900 font-medium">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 text-green-600 font-bold mb-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-sm">Available for Consultations</span>
                </div>
                <p className="text-sm text-slate-500">Our regional experts are currently accepting new projects for Q3 2026.</p>
              </div>
            </div>

            {/* Styled Map */}
            <div className="h-64 rounded-[2rem] overflow-hidden grayscale contrast-125 border border-slate-100 shadow-inner">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.2774443579!2d36.8172!3d-1.2863!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d031357aef%3A0x8e647730a102715!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2ske!4v1715000000000!5m2!1sen!2ske"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="Map"
              />
            </div>
          </div>

          {/* Contact Form */}
          <motion.div 
            layout
            className="lg:col-span-7 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100 order-1 lg:order-2"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs uppercase font-bold tracking-widest text-slate-400">Your Name</Label>
                  <Input 
                    className="h-12 bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-primary/20" 
                    placeholder="Jane Doe" 
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase font-bold tracking-widest text-slate-400">Email Address</Label>
                  <Input 
                    type="email" 
                    className="h-12 bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-primary/20" 
                    placeholder="jane@company.com" 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs uppercase font-bold tracking-widest text-slate-400">Nature of Inquiry</Label>
                <Select onValueChange={(v) => setFormData({...formData, serviceType: v})}>
                  <SelectTrigger className="h-12 bg-slate-50 border-none">
                    <SelectValue placeholder="Select interest" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="safari" className="flex items-center gap-2"><Compass className="w-4 h-4 inline mr-2" /> Safari Tours</SelectItem>
                    <SelectItem value="data" className="flex items-center gap-2"><Database className="w-4 h-4 inline mr-2" /> Data Services</SelectItem>
                    <SelectItem value="other">General Inquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs uppercase font-bold tracking-widest text-slate-400">How can we help?</Label>
                <Textarea 
                  className="bg-slate-50 border-none min-h-[150px] focus-visible:ring-2 focus-visible:ring-primary/20" 
                  placeholder={isSafari ? "Tell us about your dream destination..." : "Describe your data challenges..."} 
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required 
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className={cn(
                  "w-full h-14 text-lg font-bold transition-all duration-500",
                  isSafari ? "bg-secondary hover:bg-secondary/90 shadow-orange-200 shadow-lg" : 
                  isData ? "bg-accent hover:bg-accent/90 shadow-blue-200 shadow-lg" : 
                  "bg-primary"
                )}
              >
                <Send className="w-5 h-5 mr-3" />
                {isSafari ? "Request Safari Quote" : isData ? "Begin Data Strategy" : "Send Message"}
              </Button>

              <div className="flex items-center justify-center gap-6 pt-6 opacity-40 grayscale">
                <span className="text-xs font-bold uppercase tracking-tighter">Secure Submission</span>
                <span className="text-xs font-bold uppercase tracking-tighter">Encrypted Data</span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};