import { motion } from "framer-motion";
import { X } from "lucide-react";
import { BookingForm } from "./BookingForm";

export const TourModal = ({ tour, onClose }: any) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white max-w-4xl w-full rounded-3xl overflow-hidden relative"
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6"
        >
          <X />
        </button>

        {/* Hero Image */}
        <div className="h-64">
          <img
            src={tour.image}
            alt={tour.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-8 grid md:grid-cols-2 gap-8">
          {/* Tour Details */}
          <div>
            <h2 className="text-3xl font-bold mb-2">{tour.title}</h2>
            <p className="text-muted-foreground mb-4">{tour.location}</p>
            <p className="mb-6">{tour.description}</p>

            <ul className="space-y-2 text-sm">
              <li><strong>Duration:</strong> {tour.duration}</li>
              <li><strong>Includes:</strong> Guides, accommodation, park fees</li>
              <li><strong>Best season:</strong> June – October</li>
            </ul>
          </div>

          {/* Booking Form */}
          <BookingForm tour={tour} />
        </div>
      </motion.div>
    </motion.div>
  );
};
