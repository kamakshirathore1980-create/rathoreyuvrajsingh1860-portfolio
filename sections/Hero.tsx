"use client";

import { motion } from "framer-motion";
import Stars from "@/components/effects/Stars";

export default function Hero() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-white">
      <Stars />

      <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-950 to-black" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6"
      >
        <motion.h1
          initial={{ letterSpacing: "0.4em", opacity: 0 }}
          animate={{ letterSpacing: "0em", opacity: 1 }}
          transition={{ duration: 1.4 }}
          className="text-7xl font-black md:text-[9rem]"
        >
          YUVRAJ
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-3 text-4xl tracking-[0.35em]"
        >
          SINGH RATHORE
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-gray-400 text-xl"
        >
          AI Engineer • Builder • Founder
        </motion.p>

        <motion.button
          whileHover={{
            scale: 1.08,
            boxShadow: "0 0 30px rgba(255,0,0,.35)",
          }}
          whileTap={{ scale: 0.96 }}
          className="mt-10 border border-red-600 px-10 py-4"
        >
          Explore
        </motion.button>
      </motion.div>
    </main>
  );
}
