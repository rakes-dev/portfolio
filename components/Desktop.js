"use client";
import { MotionConfig, motion } from "framer-motion";
import { Command, Download, FolderGit2, Mail, Terminal, UserRound, Wrench } from "lucide-react";
import { useMemo, useState } from "react";
import Cursor from "./Cursor";
import Palette from "./Palette";
import Projects from "./Projects";
import Dossier from "./Dossier";
import Skills from "./Skills";
import { Window, Button, spring } from "./ui";

const go = (id) => document.getElementById(id)?.scrollIntoView();

export default function Desktop({ profile, github }) {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState(["Type help, projects, career, email or resume."]);
  const [toast, setToast] = useState("");

  const commands = useMemo(() => {
    const say = (t) => { setToast(t); setTimeout(() => setToast(""), 2500); };
    return [
      { label: "Copy email address", key: "e", run: () => navigator.clipboard.writeText(profile.email).then(() => say("Email copied"), () => say(profile.email)) },
      { label: "Download resume", key: "r", run: () => { const a = document.createElement("a"); a.href = profile.resume; a.download = "Rakesh-Sardar-Resume.pdf"; a.click(); } },
      { label: "Go to projects", key: "p", run: () => go("projects") },
      { label: "Go to career", key: "c", run: () => go("career") },
      { label: "Go to skills", key: "s", run: () => go("skills") },
      { label: "Open GitHub", run: () => window.open(profile.github, "_blank", "noopener") },
      { label: "Open LinkedIn", run: () => window.open(profile.linkedin, "_blank", "noopener") },
      ...github.repos.map((r) => ({ label: `Project: ${r.name}`, run: () => go(`repo-${r.name}`) })),
    ];
  }, [profile, github]);

  const submit = (e) => {
    if (e.key !== "Enter") return;
    const v = e.currentTarget.value.trim().toLowerCase();
    e.currentTarget.value = "";
    const key = { email: "e", resume: "r", projects: "p", career: "c", skills: "s" }[v];
    if (key) commands.find((c) => c.key === key).run();
    const out = key ? "Done." : v === "help" ? "Commands: skills, projects, career, email, resume, whoami, clear" : v === "whoami" ? profile.headline : `Unknown command: ${v}. Type help.`;
    setLog((l) => (v === "clear" ? [] : [...l, `$ ${v}`, out].slice(-6)));
  };

  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <Palette open={open} setOpen={setOpen} commands={commands} />
      <main className="mx-auto max-w-4xl space-y-12 px-4 pb-32 pt-10">
        <div>
          <h1 aria-label={profile.name} className="text-[clamp(3.5rem,14vw,8.5rem)] font-extrabold leading-[.85] tracking-tight">
            {profile.name.split(" ").map((word, w) => (
              <span key={word} aria-hidden className="block">
                {[...word].map((ch, i) => (
                  <motion.span key={i} className="inline-block" initial={{ y: 60, opacity: 0, rotate: 12 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ ...spring, delay: w * 0.25 + i * 0.05 }}>{ch}</motion.span>
                ))}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-xl text-lg">{profile.headline}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button onClick={() => commands[0].run()}><Mail size={18} />Copy email</Button>
            <Button onClick={() => commands[1].run()}><Download size={18} />Download resume</Button>
          </div>
        </div>
        <Window id="terminal" title="terminal">
          <p className="mb-4 max-w-prose">{profile.bio}</p>
          <div aria-live="polite" className="rounded-lg bg-ink p-4 font-mono text-sm text-paper">
            {log.map((line, i) => <p key={i}>{line}</p>)}
            <label className="mt-2 flex gap-2">$<input onKeyDown={submit} aria-label="Terminal command" autoCapitalize="off" className="min-w-0 flex-1 bg-transparent text-base outline-none focus-visible:underline" /></label>
          </div>
        </Window>
        <Window id="skills" title="skills"><Skills groups={profile.skillGroups} /></Window>
        <Window id="projects" title="projects"><Projects {...github} /></Window>
        <Window id="career" title="career"><Dossier profile={profile} /></Window>
      </main>
      <nav aria-label="Dock" className="fixed inset-x-0 bottom-3 z-40 mx-auto flex w-fit gap-1 sm:gap-2 rounded-2xl border-2 border-ink bg-paper p-2 text-ink pb-[max(.5rem,env(safe-area-inset-bottom))]">
        {[["Terminal", Terminal, () => go("terminal")], ["Skills", Wrench, () => go("skills")], ["Projects", FolderGit2, () => go("projects")], ["Career", UserRound, () => go("career")], ["Search", Command, () => setOpen(true)]].map(([label, Icon, run]) => (
          <motion.button data-magnetic key={label} onClick={run} whileHover={{ y: -8, scale: 1.12 }} whileTap={{ scale: 0.9 }} transition={spring} className="flex w-14 sm:w-16 flex-col items-center gap-1 rounded-lg py-1 text-xs hover:bg-butter">
            <Icon size={22} />{label}
          </motion.button>
        ))}
      </nav>
      {toast && <p role="status" className="fixed right-4 top-4 z-[60] rounded-md border-2 border-ink bg-butter px-4 py-2 font-bold text-ink">{toast}</p>}
    </MotionConfig>
  );
}
