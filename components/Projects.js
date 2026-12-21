"use client";
import { ExternalLink, Github, Star } from "lucide-react";
import { Spotlight, Button } from "./ui";

const colors = { JavaScript: "#f1e05a", TypeScript: "#3178c6", Java: "#b07219", Python: "#3572A5", HTML: "#e34c26", CSS: "#663399", "Jupyter Notebook": "#DA5B0B" };
const color = (l) => colors[l] || "#8b93b8";
const date = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function Activity({ repos, calendar }) {
  const counts = {};
  repos.forEach((r) => r.language && (counts[r.language] = (counts[r.language] || 0) + 1));
  const langs = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const total = langs.reduce((s, [, n]) => s + n, 0);
  return (
    <div className="mb-6 space-y-4">
      <div>
        <p className="mb-2 font-bold">Primary language across {total} repositories</p>
        <div className="flex h-5 overflow-hidden rounded-full border-2 border-ink">
          {langs.map(([l, n]) => <span key={l} title={`${l}: ${n}`} style={{ width: `${(n / total) * 100}%`, background: color(l) }} />)}
        </div>
        <ul className="mt-2 flex flex-wrap gap-x-4 text-sm">
          {langs.map(([l, n]) => <li key={l} className="flex items-center gap-1"><i className="h-2 w-2 rounded-full" style={{ background: color(l) }} />{l} ({n})</li>)}
        </ul>
      </div>
      {calendar && (
        <div>
          <p className="mb-2 font-bold">{calendar.totalContributions} contributions in the past year</p>
          <div className="flex gap-[3px] overflow-x-auto pb-2">
            {calendar.weeks.map((w, i) => (
              <div key={i} className="flex flex-col gap-[3px]">
                {w.contributionDays.map((d) => (
                  <span key={d.date} title={`${d.date}: ${d.contributionCount}`} className="h-2.5 w-2.5 rounded-sm"
                    style={{ background: d.contributionCount ? `rgba(36,54,201,${Math.min(0.25 + d.contributionCount / 8, 1)})` : "#d9ddf3" }} />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Projects({ repos, calendar, live }) {
  return (
    <>
      <Activity repos={repos} calendar={calendar} />
      {!live && <p className="mb-4 text-sm">GitHub isn’t responding, so this is a saved copy of the list.</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        {repos.map((r) => (
          <div key={r.name} id={`repo-${r.name}`} className="scroll-mt-6">
            <Spotlight className="h-full">
              <h3 className="break-words text-xl font-extrabold">{r.name}</h3>
              <p className="text-sm">{r.description || "No description yet."}</p>
              <div className="mt-auto flex flex-wrap items-center gap-3 text-xs">
                {r.language && <span className="rounded-full border border-ink px-2 py-0.5" style={{ borderLeft: `10px solid ${color(r.language)}` }}>{r.language}</span>}
                <span className="flex items-center gap-1"><Star size={13} />{r.stars}</span>
                <span>Updated {date(r.updated)}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button href={r.url} target="_blank" rel="noreferrer"><Github size={16} />Source code</Button>
                {r.demo && <Button href={r.demo.startsWith("http") ? r.demo : `https://${r.demo}`} target="_blank" rel="noreferrer"><ExternalLink size={16} />Live demo</Button>}
              </div>
            </Spotlight>
          </div>
        ))}
      </div>
    </>
  );
}
