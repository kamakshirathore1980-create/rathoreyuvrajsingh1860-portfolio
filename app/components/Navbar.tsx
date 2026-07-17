"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 z-50 w-full"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        <h1 className="text-lg font-bold tracking-[0.3em] text-white">
          YSR
        </h1>

        <div className="hidden gap-8 md:flex text-gray-400">
          <a href="#">About</a>
          <a href="#">Projects</a>
          <a href="#">Journey</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </motion.nav>
  );
}