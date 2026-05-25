import React from "react";
import { motion } from "framer-motion";
import { recentBookings } from "../data/mockData";

const BookingsTable: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
      style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}
    >
      <div className="p-4 md:p-6 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Reservations recentes</h3>
            <p className="text-sm text-gray-500">Derniere mise a jour il y a 5 min</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-4 py-2 rounded-xl text-sm font-medium text-white self-start"
            style={{ background: "linear-gradient(135deg, #40E0D0, #00BFFF)" }}
          >
            Voir tout
          </motion.button>
        </div>
      </div>

      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Client</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Hotel</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Dates</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Prix</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Commission</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Statut</th>
            </tr>
          </thead>
          <tbody>
            {recentBookings.map((b, i) => (
              <motion.tr
                key={b.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.08 }}
                className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
              >
                <td className="px-6 py-4 text-sm font-medium text-cyan-600">{b.id}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      style={{ background: "linear-gradient(135deg, #40E0D0, #00BFFF)" }}>
                      {b.client.split(" ").map(n => n[0]).join("")}
                    </div>
                    <span className="text-sm text-gray-900">{b.client}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{b.hotel}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{b.dates}</td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-900">{b.prix}</td>
                <td className="px-6 py-4 text-sm font-semibold text-emerald-600">{b.commission}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    b.statut === "confirmee"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }`}>
                    {b.statut === "confirmee" ? "Confirmee" : "En attente"}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden divide-y divide-gray-100">
        {recentBookings.map((b, i) => (
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + i * 0.08 }}
            className="p-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: "linear-gradient(135deg, #40E0D0, #00BFFF)" }}>
                  {b.client.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{b.client}</p>
                  <p className="text-xs text-gray-500">{b.id}</p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                b.statut === "confirmee"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}>
                {b.statut === "confirmee" ? "Confirmee" : "En attente"}
              </span>
            </div>
            <p className="text-sm text-gray-600">{b.hotel} - {b.destination}</p>
            <p className="text-xs text-gray-400 mt-1">{b.dates}</p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-sm font-semibold text-gray-900">{b.prix}</span>
              <span className="text-sm font-semibold text-emerald-600">+{b.commission}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default BookingsTable;
