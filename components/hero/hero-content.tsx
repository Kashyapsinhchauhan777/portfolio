"use client";

import { motion } from "framer-motion";

export default function HeroContent() {
  return (
    <motion.div
         initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
        duration: 0.8,
        ease: "easeOut",
        }}
        className="max-w-2xl">

      {/* Badge */}
      <div className="inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300 backdrop-blur-xl">
        ✨ Available for Freelance Projects
      </div>

      {/* Heading */}

      <h1 className="mt-8 text-6xl font-bold leading-tight lg:text-7xl">
        Premium websites
        <br />
        <span className="bg-gradient-to-r from-white via-violet-300 to-cyan-300 bg-clip-text text-transparent">
          that people remember.
        </span>
      </h1>

      {/* Description */}

      <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
        I design and build premium websites that help businesses
        earn trust, attract customers, and grow online through
        modern web experiences.
      </p>

      {/* Buttons */}

      <div className="mt-10 flex gap-5">

        <button className="rounded-full bg-violet-600 px-8 py-4 font-medium transition hover:scale-105 hover:bg-violet-500">
          View My Work
        </button>

        <button className="rounded-full border border-white/15 bg-white/5 px-8 py-4 font-medium backdrop-blur-xl transition hover:border-violet-400">
          Let's Talk
        </button>

      </div>

    </motion.div>
  );
}