import React from "react";
import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  up: boolean;
  icon: string;
  index: number;
}

const iconMap: Record<string, React.ReactNode> = {
  booking: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  ),
  commission: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  clients: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
    </svg>
  ),
  conversion: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
};

const gradients = [
  "linear-gradient(135deg, #40E0D0, #00BFFF)",
  "linear-gradient(135deg, #FFA500, #FF6347)",
  "linear-gradient(135deg, #7C3AED, #EC4899)",
  "linear-gradient(135deg, #10B981, #059669)",
];

const StatCard: React.FC<StatCardProps> = ({ label, value, change, up, icon, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
      className="bg-white rounded-2xl p-5 md:p-6 border border-gray-100 cursor-pointer"
      style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-500 font-medium">{label}</p>
          <motion.p
            className="text-2xl md:text-3xl font-bold text-gray-900 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.3 }}
          >
            {value}
          </motion.p>
          <div className="flex items-center gap-1.5 mt-2">
            <span className={`text-sm font-semibold ${up ? "text-emerald-500" : "text-red-500"}`}>
              {change}
            </span>
            <svg
              width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke={up ? "#10B981" : "#EF4444"} strokeWidth="2.5"
              style={{ transform: up ? "none" : "rotate(180deg)" }}
            >
              <path d="M18 15l-6-6-6 6" />
            </svg>
            <span className="text-xs text-gray-400">vs mois dernier</span>
          </div>
        </div>
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-white flex-shrink-0"
          style={{ background: gradients[index % gradients.length] }}
        >
          {iconMap[icon]}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
