"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ProductsPage() {
  const [sortBy, setSortBy] = useState("sales");

  const products = [
    { id: 1, name: "Classic Croissant", category: "Pastry", price: "$4.50", stock: 156, sales: 342, image: "🥐" },
    { id: 2, name: "Sourdough Loaf", category: "Bread", price: "$6.99", stock: 89, sales: 298, image: "🍞" },
    { id: 3, name: "Vanilla Cupcake", category: "Cake", price: "$3.99", stock: 234, sales: 276, image: "🧁" },
    { id: 4, name: "Chocolate Donut", category: "Pastry", price: "$2.99", stock: 312, sales: 245, image: "🍩" },
    { id: 5, name: "Cinnamon Roll", category: "Pastry", price: "$3.50", stock: 128, sales: 267, image: "🌀" },
    { id: 6, name: "Chocolate Cake", category: "Cake", price: "$12.99", stock: 45, sales: 89, image: "🎂" },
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
          Product Inventory
        </h1>
        <p className="text-amber-800 font-medium">Manage your bakery products and inventory</p>
      </motion.div>

      {/* Top Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white rounded-2xl p-6 border border-amber-100 shadow-lg"
      >
        <div className="flex gap-4">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border-2 border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none text-amber-900 font-semibold"
          >
            <option value="sales">Sort by Sales</option>
            <option value="price">Sort by Price</option>
            <option value="stock">Sort by Stock</option>
          </select>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 bg-gradient-to-r from-amber-700 to-orange-600 text-white rounded-full font-bold hover:shadow-lg transition-shadow"
        >
          + Add Product
        </motion.button>
      </motion.div>

      {/* Product Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {products.map((product) => (
          <motion.div
            key={product.id}
            variants={itemVariants}
            whileHover={{ y: -10 }}
            className="bg-white rounded-2xl shadow-lg border border-amber-100 overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="h-32 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
              <span className="text-6xl">{product.image}</span>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold text-amber-900 mb-2">{product.name}</h3>
              <p className="text-amber-700 text-sm font-semibold mb-4">{product.category}</p>

              <div className="grid grid-cols-2 gap-4 mb-4 py-4 border-y-2 border-amber-100">
                <div>
                  <p className="text-amber-600 text-xs uppercase font-bold">Price</p>
                  <p className="text-2xl font-bold text-amber-900">{product.price}</p>
                </div>
                <div>
                  <p className="text-amber-600 text-xs uppercase font-bold">Stock</p>
                  <p className="text-2xl font-bold text-amber-900">{product.stock}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-amber-600 text-xs uppercase font-bold mb-1">Sales This Month</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-green-600">{product.sales}</span>
                  <span className="text-green-600 text-sm font-bold">↑ 12%</span>
                </div>
              </div>

              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-bold hover:bg-blue-200 transition-colors"
                >
                  Edit
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 px-4 py-2 bg-red-100 text-red-700 rounded-lg font-bold hover:bg-red-200 transition-colors"
                >
                  Delete
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
