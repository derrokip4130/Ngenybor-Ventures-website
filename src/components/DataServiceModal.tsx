import { motion } from "framer-motion";
import { X } from "lucide-react";
import { BookingForm } from "./BookingForm";

export const DataServiceModal = ({ service, onClose }: any) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white text-black w-full max-w-xl rounded-3xl p-8 relative"
        initial={{ scale: 0.9, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 40 }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-black"
        >
          <X />
        </button>

        <h2 className="text-2xl font-bold mb-2">{service.title}</h2>
        <p className="text-muted-foreground mb-4">{service.description}</p>

        <ul className="space-y-2 mb-6">
          {service.features.map((f: string, i: number) => (
            <li key={i}>• {f}</li>
          ))}
        </ul>

        <BookingForm
          serviceType="Data Consultation"
          subject={service.title}
        />
      </motion.div>
    </motion.div>
  );
};
