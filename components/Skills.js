"use client";
import { motion } from "framer-motion";
import { FaAws, FaBrain, FaDatabase, FaJava } from "react-icons/fa6";
import { SiC, SiDocker, SiExpress, SiGo, SiMongodb, SiNextdotjs, SiNodedotjs, SiPython, SiReact, SiSpringboot } from "react-icons/si";
import { spring } from "./ui";

const icons = {
  C: [SiC, "#5c6bc0"], Java: [FaJava, "#e76f00"], Python: [SiPython, "#3776ab"], Go: [SiGo, "#00add8"], SQL: [FaDatabase, "#2436c9"],
  React: [SiReact, "#087ea4"], "Next.js": [SiNextdotjs, "#000000"], "Node.js": [SiNodedotjs, "#3c873a"], Express: [SiExpress, "#000000"],
  "Spring Boot": [SiSpringboot, "#6db33f"], MongoDB: [SiMongodb, "#47a248"], AWS: [FaAws, "#ff7a30"], "AI/ML": [FaBrain, "#d6336c"],
  "Docker CI/CD Pipeline": [SiDocker, "#2496ed"],
};

export default function Skills({ groups }) {
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <div key={g.title}>
          <h3 className="mb-3 text-lg font-extrabold">{g.title}</h3>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {g.items.map((name) => {
              const [Icon, color] = icons[name] || [FaDatabase, "#0e1440"];
              return (
                <motion.li key={name} whileHover={{ y: -4, rotate: -1 }} whileTap={{ scale: 0.95 }} transition={spring}
                  className="flex min-h-14 items-center gap-3 rounded-lg border-2 border-ink bg-white px-3 font-bold">
                  <Icon aria-hidden size={26} color={color} className="shrink-0" />{name}
                </motion.li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
