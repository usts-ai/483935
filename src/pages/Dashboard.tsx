import React, { useState } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import MarginChart from "../components/MarginChart";
import DestinationCard from "../components/DestinationCard";
import BookingsTable from "../components/BookingsTable";
import HotelSearch from "../components/HotelSearch";
import { stats, topDestinations } from "../data/mockData";

const Dashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Sidebar
        open={sidebarOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-x-hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 md:mb-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <motion.h2
                  className="text-2xl md:text-3xl font-bold text-gray-900"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Bonjour, Agent Leroux
                  <motion.span
                    animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                    transition={{ duration: 2.5, delay: 0.8 }}
                    className="inline-block ml-2"
                  >
                    {"\u{1F44B}"}
                  </motion.span>
                </motion.h2>
                <motion.p
                  className="text-gray-500 mt-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  Voici un apercu de votre activite du jour
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2"
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-lg"
                  style={{
                    background: "linear-gradient(135deg, #40E0D0, #00BFFF)",
                    boxShadow: "0 4px 15px rgba(64,224,208,0.4)",
                  }}
                >
                  + Nouvelle reservation
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Exporter CSV
                </motion.button>
              </motion.div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} {...stat} index={i} />
            ))}
          </div>

          <HotelSearch />

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-8">
            <div className="xl:col-span-2">
              <RevenueChart />
            </div>
            <div>
              <MarginChart />
            </div>
          </div>

          <div className="mt-6 md:mt-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center justify-between mb-4"
            >
              <h3 className="text-lg font-bold text-gray-900">Destinations populaires</h3>
              <button className="text-sm font-medium hover:underline" style={{ color: "#00BFFF" }}>
                Voir tout
              </button>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {topDestinations.map((dest, i) => (
                <DestinationCard key={dest.nom} {...dest} index={i} />
              ))}
            </div>
          </div>

          <div className="mt-6 md:mt-8">
            <BookingsTable />
          </div>

          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 md:mt-12 pt-8 border-t border-gray-200"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                    style={{ background: "linear-gradient(135deg, #40E0D0, #00BFFF)" }}>
                    TV
                  </div>
                  <span className="font-bold text-gray-900">TravelAgent</span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">
                  La plateforme SaaS pour les agents de voyage independants. Gerez vos reservations, commissions et clients en un seul endroit.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Produit</h4>
                <ul className="space-y-2">
                  {["Fonctionnalites", "Tarifs", "API", "Integrations"].map((item) => (
                    <li key={item}>
                      <motion.a
                        href="#"
                        whileHover={{ x: 4 }}
                        className="text-sm text-gray-500 hover:text-cyan-500 transition-colors block"
                      >
                        {item}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Entreprise</h4>
                <ul className="space-y-2">
                  {["A propos", "Blog", "Carrieres", "Contact"].map((item) => (
                    <li key={item}>
                      <motion.a
                        href="#"
                        whileHover={{ x: 4 }}
                        className="text-sm text-gray-500 hover:text-cyan-500 transition-colors block"
                      >
                        {item}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Legal</h4>
                <ul className="space-y-2">
                  {["Mentions legales", "CGU", "Politique de confidentialite", "Cookies"].map((item) => (
                    <li key={item}>
                      <motion.a
                        href="#"
                        whileHover={{ x: 4 }}
                        className="text-sm text-gray-500 hover:text-cyan-500 transition-colors block"
                      >
                        {item}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-t border-gray-100 pt-6">
              <p className="text-sm text-gray-400">
                2026 TravelAgent. Tous droits reserves.
              </p>
              <div className="flex items-center gap-4">
                {["twitter", "linkedin", "facebook"].map((social) => (
                  <motion.a
                    key={social}
                    href="#"
                    whileHover={{ scale: 1.2, y: -2 }}
                    className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-cyan-50 transition-colors"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2">
                      {social === "twitter" && <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />}
                      {social === "linkedin" && <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>}
                      {social === "facebook" && <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />}
                    </svg>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.footer>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
