"use client";
import { motion, MotionConfig } from "motion/react";
export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (<MotionConfig reducedMotion="user"><section id={id} className="wrap py-20">
    <motion.div initial={{ y: 24 }} whileInView={{ y: 0 }} viewport={{ once: true }}>
      <h2 className="text-4xl md:text-5xl">{title}</h2>{intro && <p className="mt-3 max-w-2xl text-mute">{intro}</p>}</motion.div>
    <div className="mt-10">{children}</div></section></MotionConfig>);
}
export function Tags({ items }: { items: string[] }) {
  return <ul className="flex flex-wrap gap-2">{items.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-mute">{t}</li>)}</ul>;
}
