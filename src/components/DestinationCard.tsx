import React from "react";
import { motion } from "framer-motion";

interface DestinationCardProps {
  nom: string;
  pays: string;
  reservations: number;
  image: string;
  index: number;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ nom, pays, reservations, image, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative rounded-2xl overflow-hidden cursor-pointer group"
      style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <motion.img
          src={image}
          alt={nom}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h4 className="text-white font-bold text-lg">{nom}</h4>
        <p className="text-white/70 text-sm">{pays}</p>
        <div className="flex items-center gap-2 mt-2">
          <div className="px-2.5 py-1 rounded-full text-xs font-semibold text-white"
            style={{ background: "linear-gradient(135deg, #40E0D0, #00BFFF)" }}>
            {reservations} reservations
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DestinationCard;
