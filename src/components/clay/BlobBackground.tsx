"use client";

import { motion } from "framer-motion";

export const BlobBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 2, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute h-[60vh] w-[60vh] rounded-full blur-3xl bg-clay-accent/10 -top-[10%] -left-[10%]"
      />
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, -2, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute h-[60vh] w-[60vh] rounded-full blur-3xl bg-clay-accent-alt/10 -right-[10%] top-[20%]"
      />
      <motion.div
        animate={{
          y: [0, -30, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute h-[60vh] w-[60vh] rounded-full blur-3xl bg-clay-sky/10 bottom-[10%] left-[20%]"
      />
    </div>
  );
};
