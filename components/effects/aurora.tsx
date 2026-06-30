"use client";

import { motion } from "framer-motion";

export default function Aurora() {
  return (
    <motion.div
      animate={{
        rotate: [0, 8, -8, 0],
        scale: [1, 1.08, 1],
      }}
      transition={{
        duration: 18,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="
      absolute
      left-1/2
      top-1/2
      h-[900px]
      w-[900px]
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      bg-gradient-to-r
      from-violet-500/10
      via-cyan-400/10
      to-fuchsia-500/10
      blur-[170px]
    "
    />
  );
}