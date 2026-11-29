"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface PageRevealWrapperProps {
  children: React.ReactNode;
  origin?: string;
}

export default function PageRevealWrapper({ children, origin = "12% 14%" }: PageRevealWrapperProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
      }
      style={{ transformOrigin: origin }}
      className="min-h-screen w-full"
    >
      {children}
    </motion.div>
  );
}
