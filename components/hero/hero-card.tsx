"use client";

import { motion } from "framer-motion";

export default function HeroCard() {
  return (
    <div className="hidden lg:flex">
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="w-96 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-2xl"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
          Currently Building
        </p>

        <div className="mt-8 space-y-6">
          <div>
            <h3 className="font-semibold">
              Premium Business Websites
            </h3>

            <p className="mt-2 text-sm text-zinc-400">
              Modern experiences designed to impress users and
              convert visitors into customers.
            </p>
          </div>

          <div className="h-px bg-white/10" />

          <ul className="space-y-4 text-zinc-300">
            <li>✓ Next.js 16</li>
            <li>✓ Performance Optimized</li>
            <li>✓ SEO Ready</li>
            <li>✓ Mobile First</li>
            <li>✓ Premium UI Design</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}