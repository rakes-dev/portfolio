"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function Cursor() {
  const [on, setOn] = useState(false);
  const [hot, setHot] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 38 }), sy = useSpring(y, { stiffness: 600, damping: 38 });
  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    setOn(true);
    document.body.classList.add("has-cursor");
    const move = (e) => {
      const el = e.target.closest?.("[data-magnetic],a,button,input");
      setHot(!!el);
      let px = e.clientX, py = e.clientY;
      if (el?.hasAttribute("data-magnetic")) {
        const r = el.getBoundingClientRect();
        px += (r.left + r.width / 2 - px) * 0.45;
        py += (r.top + r.height / 2 - py) * 0.45;
      }
      x.set(px); y.set(py);
    };
    addEventListener("pointermove", move);
    return () => { removeEventListener("pointermove", move); document.body.classList.remove("has-cursor"); };
  }, [x, y]);
  if (!on) return null;
  return (
    <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference">
      <motion.div animate={{ scale: hot ? 2.2 : 1 }} className="-ml-2.5 -mt-2.5 h-5 w-5 rounded-full bg-white" />
    </motion.div>
  );
}
