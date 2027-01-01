"use client";
"use client";
import { motion, MotionConfig } from "motion/react";
export default function Template({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user"><motion.div initial={{ y: 16 }} animate={{ y: 0 }} transition={{ duration: 0.3 }}>{children}</motion.div></MotionConfig>;
}
