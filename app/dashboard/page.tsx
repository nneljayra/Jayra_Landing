"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock Data
  const salesData = [
    { month: "Jan", sales: 4000, orders: 240 },
    { month: "Feb", sales: 3000, orders: 221 },
    { month: "Mar", sales: 2000, orders: 229 },
    { month: "Apr", sales: 2780, orders: 200 },
    { month: "May", sales: 1890, orders: 229 },
    { month: "Jun", sales: 2390, orders: 200 },
  ];

  const productData = [
    { name: "Croissants", value: 2400, percentage: 30 },
    { name: "Sourdough", value: 1500, percentage: 19 },
    { name: "Cupcakes", value: 1800, percentage: 23 },
    { name: "Donuts", value: 2300, percentage: 28 },
  ];

  const topProducts = [
    { id: 1, name: "Classic Croissant", sales: 342, revenue: "$2,736" },
    { id: 2, name: "Sourdough Loaf", sales: 298, revenue: "$2,084" },
    { id: 3, name: "Vanilla Cupcake", sales: 276, revenue: "$1,656" },
    { id: 4, name: "Chocolate Donut", sales: 245, revenue: "$1,470" },
  ];

  const recentOrders = [
    { id: 1001, customer: "Sarah Johnson", items: 3, total: "$45.50", status: "Completed" },
    { id: 1002, customer: "Mike Chen", items: 5, total: "$67.25", status: "Processing" },
    { id: 1003, customer: "Emma Wilson", items: 2, total: "$28.00", status: "Completed" },
    { id: 1004, customer: "John Brown", items: 4, total: "$52.75", status: "Pending" },
  ];

  const COLORS = ["#B45309", "#D97706", "#F59E0B", "#FBBF24"];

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

  const StatCard = ({ title, value, change, icon }: any) => (
    <motion.div
      variants={itemVariants}
      className="bg-white rounded-2xl p-6 shadow-lg border border-amber-100 hover:shadow-xl transition-shadow"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-amber-600 text-sm font-semibold uppercase tracking-wide">{title}</p>
          <p className="text-3xl font-bold text-amber-900 mt-2">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
      <div className={`text-sm font-semibold ${change.includes("+") ? "text-green-600" : "text-red-600"}`}>
        {change} from last month
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-4 md:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-amber-900 via-orange-600 to-yellow-600 bg-clip-text text-transparent mb-2">
              Dashboard
            </h1>
            <p className="text-amber-800 font-medium">Welcome back! 🥐 Here's your bakery overview</p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white text-amber-900 rounded-full font-semibold border-2 border-amber-700 hover:bg-amber-50 transition-colors"
            >
              Export Report
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-amber-700 to-orange-600 text-white rounded-full font-semibold hover:shadow-lg transition-shadow"
            >
              New Order
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        <StatCard title="Total Revenue" value="$12,485" change="+12.5%" icon="💰" />
        <StatCard title="Total Orders" value="284" change="+8.2%" icon="📦" />
        <StatCard title="Avg Order Value" value="$43.95" change="+3.1%" icon="💳" />
        <StatCard title="Customer Satisfaction" value="4.8/5" change="+0.3" icon="⭐" />
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex gap-4 mb-8 border-b-2 border-amber-200 pb-4 flex-wrap"
      >
        {["overview", "analytics", "products", "orders"].map((tab) => (
          <motion.button
            key={tab}
            onClick={() => setActiveTab(tab)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              activeTab === tab
                ? "bg-gradient-to-r from-amber-700 to-orange-600 text-white"
                : "text-amber-800 hover:bg-amber-100"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </motion.button>
        ))}
      </motion.div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Sales Trend */}
          <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 shadow-lg border border-amber-100">
            <h2 className="text-2xl font-bold text-amber-900 mb-6">📈 Sales Trend</h2>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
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
                  dataKey="sales"
                  stroke="#B45309"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorSales)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Orders vs Sales */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg border border-amber-100"
            >
              <h2 className="text-2xl font-bold text-amber-900 mb-6">📊 Sales & Orders</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesData}>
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
                  <Legend />
                  <Bar dataKey="sales" fill="#D97706" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="orders" fill="#F59E0B" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Product Mix */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg border border-amber-100"
            >
              <h2 className="text-2xl font-bold text-amber-900 mb-6">🍰 Product Mix</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={productData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(props: any) => `${props.name} ${props.payload.percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {productData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FEF3C7",
                      border: "2px solid #D97706",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Analytics Tab */}
      {activeTab === "analytics" && (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl p-8 shadow-lg border border-amber-100"
          >
            <h2 className="text-2xl font-bold text-amber-900 mb-6">📉 Detailed Analytics</h2>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={salesData}>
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
                <Legend />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#B45309"
                  strokeWidth={3}
                  dot={{ fill: "#D97706", r: 6 }}
                  activeDot={{ r: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="#F59E0B"
                  strokeWidth={3}
                  dot={{ fill: "#FBBF24", r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-6 border border-amber-200"
            >
              <p className="text-amber-900 font-semibold text-sm uppercase tracking-wide">Conversion Rate</p>
              <p className="text-4xl font-bold text-amber-900 mt-2">3.24%</p>
              <p className="text-amber-700 text-sm mt-2">↑ 0.5% from last week</p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-orange-100 to-yellow-100 rounded-2xl p-6 border border-orange-200"
            >
              <p className="text-orange-900 font-semibold text-sm uppercase tracking-wide">Repeat Customers</p>
              <p className="text-4xl font-bold text-orange-900 mt-2">67%</p>
              <p className="text-orange-700 text-sm mt-2">↑ 3.2% from last week</p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-yellow-100 to-amber-100 rounded-2xl p-6 border border-yellow-200"
            >
              <p className="text-yellow-900 font-semibold text-sm uppercase tracking-wide">Avg Response Time</p>
              <p className="text-4xl font-bold text-yellow-900 mt-2">2.3h</p>
              <p className="text-yellow-700 text-sm mt-2">↓ 0.4h from last week</p>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Products Tab */}
      {activeTab === "products" && (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl p-8 shadow-lg border border-amber-100"
          >
            <h2 className="text-2xl font-bold text-amber-900 mb-6">🏆 Top Products</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-amber-200">
                    <th className="text-left py-4 px-4 text-amber-900 font-bold">Product</th>
                    <th className="text-left py-4 px-4 text-amber-900 font-bold">Sales</th>
                    <th className="text-left py-4 px-4 text-amber-900 font-bold">Revenue</th>
                    <th className="text-left py-4 px-4 text-amber-900 font-bold">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {topProducts.map((product, index) => (
                    <motion.tr
                      key={product.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="border-b border-amber-100 hover:bg-amber-50 transition-colors"
                    >
                      <td className="py-4 px-4 font-semibold text-amber-900">{product.name}</td>
                      <td className="py-4 px-4 text-amber-800">{product.sales}</td>
                      <td className="py-4 px-4 font-bold text-amber-900">{product.revenue}</td>
                      <td className="py-4 px-4">
                        <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                          ↑ 12%
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Orders Tab */}
      {activeTab === "orders" && (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl p-8 shadow-lg border border-amber-100"
          >
            <h2 className="text-2xl font-bold text-amber-900 mb-6">📋 Recent Orders</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-amber-200">
                    <th className="text-left py-4 px-4 text-amber-900 font-bold">Order ID</th>
                    <th className="text-left py-4 px-4 text-amber-900 font-bold">Customer</th>
                    <th className="text-left py-4 px-4 text-amber-900 font-bold">Items</th>
                    <th className="text-left py-4 px-4 text-amber-900 font-bold">Total</th>
                    <th className="text-left py-4 px-4 text-amber-900 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order, index) => (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="border-b border-amber-100 hover:bg-amber-50 transition-colors"
                    >
                      <td className="py-4 px-4 font-mono font-bold text-amber-700">#{order.id}</td>
                      <td className="py-4 px-4 text-amber-900">{order.customer}</td>
                      <td className="py-4 px-4 text-amber-800">{order.items}</td>
                      <td className="py-4 px-4 font-bold text-amber-900">{order.total}</td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                            order.status === "Completed"
                              ? "bg-green-100 text-green-800"
                              : order.status === "Processing"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Footer Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 flex flex-col md:flex-row gap-4 items-center justify-between bg-white rounded-2xl p-6 border border-amber-100 shadow-lg"
      >
        <div className="text-amber-900 font-semibold">
          Need help? Check our <span className="text-amber-700">documentation</span>
        </div>
        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-amber-700 to-orange-600 text-white rounded-full font-bold hover:shadow-lg transition-shadow"
          >
            Back to Home
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}
