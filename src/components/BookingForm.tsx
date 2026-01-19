import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const BookingForm = ({ serviceType, subject }: any) => {
  const { toast } = useToast();
  const [data, setData] = useState({ name: "", email: "", message: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: data.name,
          email: data.email,
          serviceType,
          message: `Service: ${subject}\n\n${data.message}`,
        },
        publicKey
      );

      toast({
        title: "Request Sent",
        description: "Our team will contact you shortly.",
      });

      setData({ name: "", email: "", message: "" });
    } catch {
      toast({
        title: "Submission Failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Input placeholder="Your name" required onChange={e => setData({ ...data, name: e.target.value })} />
      <Input type="email" placeholder="Your email" required onChange={e => setData({ ...data, email: e.target.value })} />
      <Textarea placeholder="Describe your needs…" onChange={e => setData({ ...data, message: e.target.value })} />
      <Button className="w-full bg-accent text-white">Send Request</Button>
    </form>
  );
};
