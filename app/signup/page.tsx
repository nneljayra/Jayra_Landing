// app/signup/page.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

// Zod schema for form validation
const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormValues) => {
    setError("");
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        router.push("/login"); // Redirect to login on success
      } else {
        const errData = await res.json();
        setError(errData.error || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to connect to the server.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 text-6xl opacity-20">🎂</div>
      <div className="absolute bottom-20 right-10 text-5xl opacity-20 animate-bounce">🧁</div>
      <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white bg-opacity-95 backdrop-blur-sm p-10 rounded-3xl shadow-2xl w-full max-w-md border border-amber-100 relative z-10"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-black bg-gradient-to-r from-amber-900 to-orange-600 bg-clip-text text-transparent mb-1">
            Jayra Lenn
          </h1>
          <p className="text-amber-700 text-sm font-semibold tracking-widest">BAKESHOP</p>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-center text-amber-900 mb-2"
        >
          Join Us Today
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-amber-700 text-sm mb-8 font-medium"
        >
          Get exclusive access to our freshest creations & special orders
        </motion.p>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 bg-red-50 text-red-700 rounded-xl text-sm border border-red-200"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-sm font-semibold text-amber-900 mb-2">Full Name</label>
            <input
              {...register("name")}
              className="w-full p-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none text-amber-900 placeholder-amber-400 transition-colors"
              placeholder="Your Name"
            />
            {errors.name && <p className="text-red-600 text-xs mt-2 font-medium">{errors.name.message}</p>}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <label className="block text-sm font-semibold text-amber-900 mb-2">Email Address</label>
            <input
              {...register("email")}
              className="w-full p-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none text-amber-900 placeholder-amber-400 transition-colors"
              placeholder="your@email.com"
            />
            {errors.email && <p className="text-red-600 text-xs mt-2 font-medium">{errors.email.message}</p>}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <label className="block text-sm font-semibold text-amber-900 mb-2">Password</label>
            <input
              type="password"
              {...register("password")}
              className="w-full p-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none text-amber-900 placeholder-amber-400 transition-colors"
              placeholder="••••••••"
            />
            {errors.password && <p className="text-red-600 text-xs mt-2 font-medium">{errors.password.message}</p>}
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 bg-gradient-to-r from-amber-700 to-orange-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-sm mt-8"
          >
            {isSubmitting ? "Creating..." : "Create Account"}
          </motion.button>
        </form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-6 text-center text-sm text-amber-800"
        >
          Already have an account?{" "}
          <Link href="/login" className="text-amber-700 font-bold hover:text-orange-600 transition-colors">
            Sign in here
          </Link>
        </motion.p>
      </motion.div>
    </div>
  );
}