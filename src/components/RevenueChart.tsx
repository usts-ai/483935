import React from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { revenueData } from "../data/mockData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 text-white rounded-xl px-4 py-3 shadow-xl border border-gray-700">
        <p className="text-sm font-semibold mb-1">{label}</p>
        <p className="text-xs text-cyan-400">
          Commissions: {payload[0]?.value?.toLocaleString()} &euro;
        </p>
        <p className="text-xs text-orange-400">
          Reservations: {payload[1]?.value}
        </p>
      </div>
    );
  }
  return null;
};

const RevenueChart: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="bg-white rounded-2xl p-4 md:p-6 border border-gray-100"
      style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Revenus & Reservations</h3>
          <p className="text-sm text-gray-500">Performance annuelle 2026</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ background: "#40E0D0" }} />
            <span className="text-xs text-gray-500">Commissions</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ background: "#FFA500" }} />
            <span className="text-xs text-gray-500">Reservations</span>
          </div>
        </div>
      </div>
      <div className="w-full h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCommissions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#40E0D0" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#40E0D0" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorReservations" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FFA500" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FFA500" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="mois" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="commissions"
              stroke="#40E0D0"
              strokeWidth={3}
              fill="url(#colorCommissions)"
              dot={false}
              activeDot={{ r: 6, fill: "#40E0D0", stroke: "#fff", strokeWidth: 3 }}
            />
            <Area
              type="monotone"
              dataKey="reservations"
              stroke="#FFA500"
              strokeWidth={3}
              fill="url(#colorReservations)"
              dot={false}
              activeDot={{ r: 6, fill: "#FFA500", stroke: "#fff", strokeWidth: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default RevenueChart;
