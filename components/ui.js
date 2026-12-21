"use client";
import { motion, useDragControls, useMotionValue, useMotionTemplate } from "framer-motion";
import { useEffect, useState } from "react";

export const spring = { type: "spring", stiffness: 320, damping: 24 };

export function Window({ id, title, children }) {
  const drag = useDragControls();
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(matchMedia("(pointer: fine) and (min-width: 768px)").matches), []);
  return (
    <motion.section id={id} drag={fine} dragControls={drag} dragListener={false} dragMomentum={false}
      className="relative scroll-mt-6 overflow-hidden rounded-xl border-2 border-ink bg-paper text-ink shadow-[8px_8px_0_#0e1440]">
      <header onPointerDown={(e) => fine && drag.start(e)} className="flex select-none items-center gap-2 border-b-2 border-ink bg-butter px-4 py-2">
        <span className="h-3 w-3 rounded-full border-2 border-ink bg-tang" />
        <h2 className="font-mono text-sm font-bold">{title}</h2>
      </header>
      <div className="p-4 sm:p-7">{children}</div>
    </motion.section>
  );
}

export function Spotlight({ children, className = "" }) {
  const x = useMotionValue(-300), y = useMotionValue(-300);
  const background = useMotionTemplate`radial-gradient(220px circle at ${x}px ${y}px, rgba(255,122,48,.28), transparent 70%)`;
  return (
    <motion.article whileHover={{ y: -5 }} whileTap={{ scale: 0.98 }} transition={spring}
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top); }}
      className={`relative rounded-lg border-2 border-ink bg-white p-4 ${className}`}>
      <motion.div aria-hidden style={{ background }} className="pointer-events-none absolute inset-0 rounded-lg" />
      <div className="relative flex h-full flex-col gap-3">{children}</div>
    </motion.article>
  );
}

export function Button({ children, href, ...props }) {
  const Tag = href ? motion.a : motion.button;
  return (
    <Tag data-magnetic href={href} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.93 }} transition={spring}
      className="inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-ink bg-tang px-4 font-bold text-ink" {...props}>
      {children}
    </Tag>
  );
}
