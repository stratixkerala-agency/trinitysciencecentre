"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ClayCardProps {
  children: React.ReactNode;
  className?: string;
  hoverLift?: boolean;
}

export const ClayCard = ({ children, className, hoverLift = true }: ClayCardProps) => {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -8 } : {}}
      className={cn(
        "relative overflow-hidden rounded-[32px] bg-white/70 p-8 text-clay-foreground shadow-clayCard backdrop-blur-xl transition-all duration-500",
        className
      )}
    >
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.div>
  );
};
