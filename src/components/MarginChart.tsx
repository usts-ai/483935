import React from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { marginData } from "../data/mockData";

const barColors = ["#40E0D0", "#00BFFF", "#FFA500", "#7C3AED", "#EC4899"];

const CustomBarTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 text-white rounded-xl px-4 py-3 shadow-xl border border-gray-700">
        <p className="text-sm font-semibold">{label}</p>
        <p className="text-xs text-cyan-400 mt-1">Marge: {payload[0]?.value}%</p>
      </div>
    );
  }
  return null;
};

const MarginChart: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="bg-white rounded-2xl p-4 md:p-6 border border-gray-100"
      style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}
    >
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900">Marges par categorie</h3>
        <p className="text-sm text-gray-500">Configuration des marges appliquees</p>
      </div>
      <div className="w-full h-56 md:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={marginData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="categorie" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} unit="%" />
            <Tooltip content={<CustomBarTooltip />} />
            <Bar dataKey="marge" radius={[8, 8, 0, 0]} barSize={40}>
              {marginData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default MarginChart;
