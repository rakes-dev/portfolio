"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { spring } from "./ui";

export default function Palette({ open, setOpen, commands }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const list = commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));
  const run = (c) => { if (!c) return; setOpen(false); c.run(); };

  useEffect(() => {
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); return; }
      if (e.key === "Escape") return setOpen(false);
      if (open || e.metaKey || e.ctrlKey || e.altKey || e.target.matches("input,textarea")) return;
      commands.find((c) => c.key === e.key.toLowerCase())?.run();
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [open, commands, setOpen]);
  useEffect(() => { setQ(""); setI(0); }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 bg-ink/70 p-4 pt-[12vh]">
          <motion.div role="dialog" aria-modal="true" aria-label="Command palette" initial={{ y: 30, scale: 0.95 }} animate={{ y: 0, scale: 1 }} transition={spring}
            onClick={(e) => e.stopPropagation()} className="mx-auto max-w-lg overflow-hidden rounded-xl border-2 border-ink bg-paper text-ink">
            <input autoFocus value={q} placeholder="Search projects and actions" aria-label="Search commands"
              onChange={(e) => { setQ(e.target.value); setI(0); }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); setI((n) => Math.min(n + 1, list.length - 1)); }
                if (e.key === "ArrowUp") { e.preventDefault(); setI((n) => Math.max(n - 1, 0)); }
                if (e.key === "Enter") run(list[i]);
              }}
              className="w-full border-b-2 border-ink bg-white p-4 text-base outline-none" />
            <ul className="max-h-[50vh] overflow-auto p-2">
              {list.map((c, n) => (
                <li key={c.label}>
                  <button ref={(el) => { if (n === i) el?.scrollIntoView({ block: "nearest" }); }} onClick={() => run(c)} onPointerEnter={() => setI(n)}
                    className={`flex min-h-11 w-full items-center justify-between rounded-md px-3 text-left ${n === i ? "bg-butter" : ""}`}>
                    {c.label}{c.key && <kbd className="font-mono text-xs">{c.key.toUpperCase()}</kbd>}
                  </button>
                </li>
              ))}
              {!list.length && <li className="p-3">No match. Try a project name or “email”.</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
