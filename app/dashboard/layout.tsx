"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { label: "Dashboard", icon: "📊", href: "/dashboard" },
    { label: "Orders", icon: "📦", href: "/dashboard/orders" },
    { label: "Products", icon: "🍰", href: "/dashboard/products" },
    { label: "Analytics", icon: "📈", href: "/dashboard/analytics" },
    { label: "Settings", icon: "⚙️", href: "/dashboard/settings" },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Sidebar */}
      <motion.div
        initial={{ x: -250 }}
        animate={{ x: sidebarOpen ? 0 : -250 }}
        className="fixed md:relative w-64 h-screen bg-white border-r-2 border-amber-100 shadow-lg z-50 overflow-y-auto"
      >
        <div className="p-6 border-b-2 border-amber-100">
          <h1 className="text-2xl font-black bg-gradient-to-r from-amber-900 to-orange-600 bg-clip-text text-transparent">
            Jayra Lenn
          </h1>
          <p className="text-amber-700 text-xs font-bold tracking-widest">BAKESHOP</p>
        </div>

        <nav className="p-6 space-y-4">
          {navItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={item.href}>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-amber-900 hover:bg-amber-50 hover:text-amber-700 transition-colors font-semibold cursor-pointer">
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t-2 border-amber-100 bg-gradient-to-b from-transparent to-amber-50">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full px-4 py-3 bg-gradient-to-r from-amber-700 to-orange-600 text-white rounded-xl font-bold hover:shadow-lg transition-shadow"
          >
            Logout
          </motion.button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-white border-b-2 border-amber-100 shadow-md p-6 flex items-center justify-between">
          <motion.button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-2 hover:bg-amber-50 rounded-lg"
          >
            <span className="text-2xl">☰</span>
          </motion.button>

          <div className="ml-auto flex items-center gap-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-2xl hover:bg-amber-50 p-2 rounded-lg transition-colors"
            >
              🔔
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 bg-gradient-to-r from-amber-700 to-orange-600 text-white rounded-full flex items-center justify-center font-bold hover:shadow-lg transition-shadow"
            >
              JL
            </motion.button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto">{children}</div>
      </div>
    </div>
  );
}
