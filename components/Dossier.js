"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { spring } from "./ui";

export default function Dossier({ profile }) {
  const [open, setOpen] = useState(0);
  const items = [...profile.experience, ...profile.education].sort((a, b) => b.start.localeCompare(a.start));
  return (
    <>
      <ol className="ml-2 border-l-4 border-desk">
        {items.map((it, i) => (
          <li key={it.title + it.org} className="relative pl-5">
            <span className="absolute -left-[10px] top-4 h-4 w-4 rounded-full border-2 border-ink bg-tang" />
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-3 py-3 text-left">
              <span><b className="block text-lg">{it.title}</b><span className="text-sm">{it.org}, {it.period}</span></span>
              <motion.span animate={{ rotate: open === i ? 180 : 0 }}><ChevronDown /></motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring} className="overflow-hidden text-sm">
                  {it.details.map((d) => <li key={d} className="pb-2">{d}</li>)}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ol>
      <h3 className="mb-2 mt-6 text-xl font-extrabold">Certifications</h3>
      <ul className="list-disc pl-5">{profile.certifications.map((c) => <li key={c}>{c}</li>)}</ul>
    </>
  );
}
