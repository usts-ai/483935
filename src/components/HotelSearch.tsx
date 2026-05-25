import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { hotelSearchResults } from "../data/mockData";

const HotelSearch: React.FC = () => {
  const [showResults, setShowResults] = useState(false);
  const [selectedMargin, setSelectedMargin] = useState(15);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="bg-white rounded-2xl p-4 md:p-6 border border-gray-100"
      style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}
    >
      <h3 className="text-lg font-bold text-gray-900 mb-4">Recherche rapide</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1 block">Destination</label>
          <input
            type="text"
            placeholder="Ex: Marrakech"
            className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 transition-all"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1 block">Arrivee</label>
          <input
            type="date"
            className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 transition-all"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1 block">Depart</label>
          <input
            type="date"
            className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400 transition-all"
          />
        </div>
        <div className="flex items-end">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowResults(!showResults)}
            className="w-full py-2.5 rounded-xl text-sm font-semibold text-white"
            style={{ background: "linear-gradient(135deg, #40E0D0, #00BFFF)" }}
          >
            Rechercher
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden"
          >
            <div className="flex items-center gap-3 mb-4 pt-4 border-t border-gray-100">
              <label className="text-sm text-gray-600">Marge appliquee:</label>
              <input
                type="range"
                min="5"
                max="30"
                value={selectedMargin}
                onChange={(e) => setSelectedMargin(Number(e.target.value))}
                className="flex-1 accent-cyan-500"
              />
              <span className="text-sm font-bold text-cyan-600 w-10">{selectedMargin}%</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {hotelSearchResults.map((hotel, i) => (
                <motion.div
                  key={hotel.nom}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="rounded-xl border border-gray-100 overflow-hidden group cursor-pointer"
                  style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={hotel.image}
                      alt={hotel.nom}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg">
                      <div className="flex items-center gap-1">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFA500" stroke="none">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span className="text-xs font-bold text-gray-800">{hotel.note}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-gray-900">{hotel.nom}</h4>
                      <div className="flex">
                        {Array.from({ length: hotel.etoiles }).map((_, si) => (
                          <svg key={si} width="12" height="12" viewBox="0 0 24 24" fill="#FFA500" stroke="none">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mb-3">{hotel.ville}</p>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-xs text-gray-400 line-through">{hotel.prixBase} &euro;/nuit</p>
                        <p className="text-lg font-bold" style={{ color: "#00BFFF" }}>
                          {Math.round(hotel.prixBase * (1 + selectedMargin / 100))} &euro;
                          <span className="text-xs text-gray-400 font-normal"> /nuit</span>
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 rounded-lg text-xs font-semibold text-white"
                        style={{ background: "linear-gradient(135deg, #FFA500, #FF6347)" }}
                      >
                        Reserver
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default HotelSearch;
