"use client";

import { motion } from "framer-motion";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts";

export default function AnalyticsPage() {
  const monthlyData = [
    { month: "Jan", revenue: 4000, customers: 240, items: 420 },
    { month: "Feb", revenue: 3000, customers: 221, items: 380 },
    { month: "Mar", revenue: 2000, customers: 229, items: 350 },
    { month: "Apr", revenue: 2780, customers: 200, items: 410 },
    { month: "May", revenue: 1890, customers: 229, items: 380 },
    { month: "Jun", revenue: 2390, customers: 200, items: 450 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="p-4 md:p-8 space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-amber-900 via-orange-600 to-yellow-600 bg-clip-text text-transparent mb-2">
          Advanced Analytics
        </h1>
        <p className="text-amber-800 font-medium">Deep dive into your business metrics</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Revenue Trend */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-2xl p-8 shadow-lg border border-amber-100"
        >
          <h2 className="text-2xl font-bold text-amber-900 mb-6">💰 Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D97706" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#D97706" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3E8FF" />
              <XAxis dataKey="month" stroke="#92400E" />
              <YAxis stroke="#92400E" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FEF3C7",
                  border: "2px solid #D97706",
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#B45309"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Comparison Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl p-8 shadow-lg border border-amber-100"
          >
            <h2 className="text-2xl font-bold text-amber-900 mb-6">👥 Customer Growth</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3E8FF" />
                <XAxis dataKey="month" stroke="#92400E" />
                <YAxis stroke="#92400E" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FEF3C7",
                    border: "2px solid #D97706",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="customers"
                  stroke="#B45309"
                  strokeWidth={3}
                  dot={{ fill: "#D97706", r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl p-8 shadow-lg border border-amber-100"
          >
            <h2 className="text-2xl font-bold text-amber-900 mb-6">📊 Items Sold</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3E8FF" />
                <XAxis dataKey="month" stroke="#92400E" />
                <YAxis stroke="#92400E" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FEF3C7",
                    border: "2px solid #D97706",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="items" fill="#F59E0B" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-6 border border-amber-200"
          >
            <p className="text-amber-900 font-semibold text-sm uppercase tracking-wide">Avg Revenue/Day</p>
            <p className="text-4xl font-bold text-amber-900 mt-2">$329</p>
            <p className="text-amber-700 text-sm mt-2">↑ 12.5% from last week</p>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-orange-100 to-yellow-100 rounded-2xl p-6 border border-orange-200"
          >
            <p className="text-orange-900 font-semibold text-sm uppercase tracking-wide">Total Customers</p>
            <p className="text-4xl font-bold text-orange-900 mt-2">1,234</p>
            <p className="text-orange-700 text-sm mt-2">↑ 8.3% from last month</p>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-yellow-100 to-amber-100 rounded-2xl p-6 border border-yellow-200"
          >
            <p className="text-yellow-900 font-semibold text-sm uppercase tracking-wide">Avg Order Value</p>
            <p className="text-4xl font-bold text-yellow-900 mt-2">$43.95</p>
            <p className="text-yellow-700 text-sm mt-2">↓ 2.1% from last month</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
