"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 flex flex-col items-center justify-center overflow-hidden relative">
      {/* Animated Decorative Elements */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-amber-300 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center px-6 max-w-4xl z-10"
      >
        {/* Logo/Tagline */}
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className="text-7xl md:text-8xl font-black bg-gradient-to-r from-amber-900 via-orange-600 to-yellow-600 bg-clip-text text-transparent mb-2 leading-tight">
            Jayra Lenn
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-amber-800 italic">Artisanal Bakeshop</p>
        </motion.div>

        {/* Hero Description */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-amber-900 mb-4 font-light"
        >
          Handcrafted pastries, fresh-baked breads & delightful treats
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-sm md:text-base text-orange-700 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Discover the magic of authentic baking with every bite. From traditional recipes passed down through generations to innovative flavors, we bring warmth and joy to your table. Order online or visit us for an unforgettable experience.
        </motion.p>

        {/* Feature Highlights */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-8 mb-12"
        >
          <div className="text-center">
            <div className="text-4xl mb-2">🥐</div>
            <p className="text-amber-800 font-semibold">Artisanal Crafted</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">🌾</div>
            <p className="text-amber-800 font-semibold">Premium Ingredients</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">🎂</div>
            <p className="text-amber-800 font-semibold">Custom Orders</p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Link href="/signup" className="w-full sm:w-auto">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(217, 119, 6, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-10 py-4 bg-gradient-to-r from-amber-700 to-orange-600 text-white rounded-full font-bold shadow-xl hover:shadow-2xl transition-all uppercase tracking-wider text-sm"
            >
              Order Now
            </motion.button>
          </Link>
          <Link href="/login" className="w-full sm:w-auto">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(120, 53, 15, 0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-10 py-4 bg-white text-amber-900 rounded-full font-bold shadow-lg hover:bg-amber-50 border-2 border-amber-700 transition-all uppercase tracking-wider text-sm"
            >
              Sign In
            </motion.button>
          </Link>
        </motion.div>

        {/* Bottom CTA */}
        <motion.p
          variants={itemVariants}
          className="mt-8 text-sm text-orange-700 font-medium"
        >
          ✨ Fresh baked daily • Local favorite • Order ahead available ✨
        </motion.p>
      </motion.div>
    </div>
  );
}