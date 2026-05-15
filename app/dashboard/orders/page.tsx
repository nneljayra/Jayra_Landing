"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function OrdersPage() {
  const [filter, setFilter] = useState("all");

  const orders = [
    { id: 1001, customer: "Sarah Johnson", date: "2024-05-15", items: 3, total: "$45.50", status: "Completed" },
    { id: 1002, customer: "Mike Chen", date: "2024-05-15", items: 5, total: "$67.25", status: "Processing" },
    { id: 1003, customer: "Emma Wilson", date: "2024-05-14", items: 2, total: "$28.00", status: "Completed" },
    { id: 1004, customer: "John Brown", date: "2024-05-14", items: 4, total: "$52.75", status: "Pending" },
    { id: 1005, customer: "Lisa Garcia", date: "2024-05-13", items: 6, total: "$89.99", status: "Completed" },
    { id: 1006, customer: "Tom Wilson", date: "2024-05-13", items: 2, total: "$35.00", status: "Shipped" },
  ];

  const filteredOrders = filter === "all" ? orders : orders.filter((o) => o.status === filter);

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
          Orders Management
        </h1>
        <p className="text-amber-800 font-medium">Track and manage all customer orders</p>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex gap-4 flex-wrap border-b-2 border-amber-200 pb-4"
      >
        {["all", "Completed", "Processing", "Pending", "Shipped"].map((status) => (
          <motion.button
            key={status}
            onClick={() => setFilter(status)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              filter === status
                ? "bg-gradient-to-r from-amber-700 to-orange-600 text-white"
                : "text-amber-800 hover:bg-amber-100"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </motion.button>
        ))}
      </motion.div>

      {/* Orders Table */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-2xl shadow-lg border border-amber-100 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-amber-50 to-orange-50 border-b-2 border-amber-200">
                <th className="text-left py-4 px-6 text-amber-900 font-bold">Order ID</th>
                <th className="text-left py-4 px-6 text-amber-900 font-bold">Customer</th>
                <th className="text-left py-4 px-6 text-amber-900 font-bold">Date</th>
                <th className="text-left py-4 px-6 text-amber-900 font-bold">Items</th>
                <th className="text-left py-4 px-6 text-amber-900 font-bold">Total</th>
                <th className="text-left py-4 px-6 text-amber-900 font-bold">Status</th>
                <th className="text-left py-4 px-6 text-amber-900 font-bold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, index) => (
                <motion.tr
                  key={order.id}
                  variants={itemVariants}
                  className="border-b border-amber-100 hover:bg-amber-50 transition-colors"
                >
                  <td className="py-4 px-6 font-mono font-bold text-amber-700">#{order.id}</td>
                  <td className="py-4 px-6 text-amber-900 font-semibold">{order.customer}</td>
                  <td className="py-4 px-6 text-amber-800">{order.date}</td>
                  <td className="py-4 px-6 text-amber-800">{order.items} items</td>
                  <td className="py-4 px-6 font-bold text-amber-900">{order.total}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : order.status === "Processing"
                          ? "bg-blue-100 text-blue-800"
                          : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-purple-100 text-purple-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-amber-700 font-bold hover:text-amber-900 transition-colors"
                    >
                      View
                    </motion.button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
