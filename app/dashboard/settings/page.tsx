"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function SettingsPage() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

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

  const SettingToggle = ({ label, description, enabled, onChange }: any) => (
    <motion.div
      variants={itemVariants}
      className="bg-white rounded-2xl p-6 border border-amber-100 shadow-lg flex items-center justify-between hover:shadow-xl transition-shadow"
    >
      <div>
        <h3 className="text-lg font-bold text-amber-900">{label}</h3>
        <p className="text-amber-700 text-sm mt-1">{description}</p>
      </div>
      <motion.button
        onClick={() => onChange(!enabled)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`relative w-16 h-8 rounded-full transition-colors ${
          enabled ? "bg-green-500" : "bg-gray-300"
        }`}
      >
        <motion.div
          layout
          className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full ${
            enabled ? "translate-x-8" : "translate-x-0"
          }`}
        />
      </motion.button>
    </motion.div>
  );

  return (
    <div className="p-4 md:p-8 space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-amber-900 via-orange-600 to-yellow-600 bg-clip-text text-transparent mb-2">
          Settings & Preferences
        </h1>
        <p className="text-amber-800 font-medium">Customize your dashboard experience</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Profile Section */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 border border-amber-100 shadow-lg">
          <h2 className="text-2xl font-bold text-amber-900 mb-6">👤 Profile Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-amber-900 mb-2">Full Name</label>
              <input
                type="text"
                placeholder="Jayra Lenn"
                className="w-full p-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none text-amber-900"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-amber-900 mb-2">Email</label>
              <input
                type="email"
                placeholder="contact@jayralenn.com"
                className="w-full p-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none text-amber-900"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-amber-900 mb-2">Phone</label>
              <input
                type="tel"
                placeholder="+1 (555) 000-0000"
                className="w-full p-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none text-amber-900"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-amber-900 mb-2">Location</label>
              <input
                type="text"
                placeholder="Your City, State"
                className="w-full p-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none text-amber-900"
              />
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 px-8 py-3 bg-gradient-to-r from-amber-700 to-orange-600 text-white rounded-full font-bold hover:shadow-lg transition-shadow"
          >
            Save Changes
          </motion.button>
        </motion.div>

        {/* Notifications Section */}
        <motion.div variants={itemVariants} className="space-y-4">
          <h2 className="text-2xl font-bold text-amber-900 mb-6">🔔 Notification Settings</h2>
          <SettingToggle
            label="Push Notifications"
            description="Receive push notifications for important updates"
            enabled={notificationsEnabled}
            onChange={setNotificationsEnabled}
          />
          <SettingToggle
            label="Email Alerts"
            description="Get email alerts for orders and inventory updates"
            enabled={emailAlerts}
            onChange={setEmailAlerts}
          />
        </motion.div>

        {/* Display Settings */}
        <motion.div variants={itemVariants} className="space-y-4">
          <h2 className="text-2xl font-bold text-amber-900 mb-6">🎨 Display Settings</h2>
          <SettingToggle
            label="Dark Mode"
            description="Switch to dark mode for comfortable viewing"
            enabled={darkMode}
            onChange={setDarkMode}
          />
        </motion.div>

        {/* Security Section */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 border border-amber-100 shadow-lg">
          <h2 className="text-2xl font-bold text-amber-900 mb-6">🔐 Security</h2>
          <div className="space-y-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-6 py-3 border-2 border-amber-700 text-amber-900 rounded-xl font-bold hover:bg-amber-50 transition-colors"
            >
              Change Password
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-6 py-3 border-2 border-amber-700 text-amber-900 rounded-xl font-bold hover:bg-amber-50 transition-colors"
            >
              Two-Factor Authentication
            </motion.button>
          </div>
        </motion.div>

        {/* Danger Zone */}
        <motion.div variants={itemVariants} className="bg-red-50 rounded-2xl p-8 border-2 border-red-200">
          <h2 className="text-2xl font-bold text-red-900 mb-6">⚠️ Danger Zone</h2>
          <p className="text-red-800 mb-4 font-medium">Once you delete your account, there is no going back. Please be certain.</p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-red-600 text-white rounded-full font-bold hover:bg-red-700 transition-colors"
          >
            Delete Account
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}
