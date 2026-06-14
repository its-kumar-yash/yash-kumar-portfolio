"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useTheme } from "next-themes";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { codingProfiles } from "@/data/coding";
import { education, achievements } from "@/data/education";

type Line = { id: number; kind: "cmd" | "out"; cmd?: string; node?: React.ReactNode };

const GAUGE: Record<string, number> = {
  LeetCode: 1100 / 1500,
  CodeChef: 3 / 7,
  Codeforces: 1254 / 2100,
  GeeksforGeeks: 600 / 1000,
};

function bar(frac: number, width = 20) {
  const filled = Math.round(frac * width);
  return "█".repeat(filled) + "░".repeat(width - filled);
}

function openLink(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

// ---- output renderers -------------------------------------------------
const Key = ({ children }: { children: React.ReactNode }) => (
  <span className="text-amber">{children}</span>
);
const Em = ({ children }: { children: React.ReactNode }) => (
  <span className="text-primary">{children}</span>
);
const Dim = ({ children }: { children: React.ReactNode }) => (
  <span className="text-muted-foreground">{children}</span>
);

function Neofetch() {
  const langs = skillGroups.find((g) => g.category === "Languages")?.skills ?? [];
  const rows: [string, React.ReactNode][] = [
    ["OS", "PortfolioOS 2.0 (terminal edition)"],
    ["Host", "Urban Company"],
    ["Kernel", "Software Engineer / AI"],
    ["Uptime", "since Jul 2025"],
    ["Shell", "zsh 5.9"],
    ["Resolution", "builds things that scale"],
    ["Education", "B.Tech CSE · NSUT · 8.53 CGPA"],
    ["Languages", langs.join(", ")],
    ["Location", "New Delhi, IN"],
  ];
  return (
    <div className="flex flex-col gap-4 py-1 sm:flex-row sm:gap-8">
      <pre className="text-primary leading-tight text-[11px] sm:text-sm">{`
   __ __         _
   \\ V /__ _ ___| |_
    | |/ _\\ / __| ' \\
    |_|\\__,_\\__|_||_|
   _  _
  | |/ /  _ _ __  __ _ _
  | ' < || | '  \\/ _\\ '_|
  |_|\\_\\_,_|_|_|_\\__,_|
`}</pre>
      <div className="text-sm">
        <div>
          <Em>yash</Em>
          <Dim>@</Dim>
          <Em>portfolio</Em>
        </div>
        <div className="text-muted-foreground">{"-".repeat(22)}</div>
        {rows.map(([k, v]) => (
          <div key={k}>
            <Key>{k}</Key>
            <Dim>: </Dim>
            <span>{v}</span>
          </div>
        ))}
        <div className="mt-2 flex gap-1">
          {["#ff5f56", "#ffbd2e", "#27c93f", "#38bdf8", "#a855f7", "#f472b6"].map(
            (c) => (
              <span key={c} className="h-3 w-5" style={{ background: c }} />
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default function TerminalApp() {
  const { theme, setTheme } = useTheme();
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [clock, setClock] = useState("");
  const idRef = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const booted = useRef(false);

  const nextId = () => (idRef.current += 1);
  const out = useCallback(
    (node: React.ReactNode) =>
      setLines((l) => [...l, { id: nextId(), kind: "out", node }]),
    []
  );

  // -- command implementations ----------------------------------------
  const runCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      setLines((l) => [...l, { id: nextId(), kind: "cmd", cmd: raw }]);
      if (!trimmed) return;

      const [cmd, ...args] = trimmed.split(/\s+/);
      const arg = args.join(" ");

      switch (cmd.toLowerCase()) {
        case "help":
          out(
            <div className="grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2">
              {[
                ["about", "who I am"],
                ["projects", "list my work — then `open <id>`"],
                ["experience", "work history"],
                ["skills", "my technical stack"],
                ["stats", "competitive programming"],
                ["education", "degrees & honors"],
                ["contact", "how to reach me"],
                ["resume", "download my résumé"],
                ["github / leetcode / linkedin", "open profile"],
                ["neofetch", "system info"],
                ["theme", "toggle light/dark"],
                ["clear", "clear the screen"],
              ].map(([c, d]) => (
                <div key={c}>
                  <Em>{c.padEnd(14)}</Em> <Dim>{d}</Dim>
                </div>
              ))}
            </div>
          );
          break;

        case "about":
        case "whoami":
          out(
            <div className="max-w-2xl space-y-2">
              <p>
                Hi, I&apos;m <Em>Yash Kumar</Em> — a Software Engineer at{" "}
                <span className="text-amber">Urban Company</span>, based in New
                Delhi.
              </p>
              <p className="text-muted-foreground">
                I build high-impact systems at scale — OTA microfrontend release
                pipelines, third-party integrations, and AI-driven products — and
                keep my edge sharp through competitive programming. Type{" "}
                <Em>help</Em> to explore, or click a command below.
              </p>
            </div>
          );
          break;

        case "neofetch":
          out(<Neofetch />);
          break;

        case "ls":
          out(
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              {["about", "experience", "projects", "skills", "stats", "education", "contact"].map(
                (d) => (
                  <span key={d} className="text-primary">
                    {d}/
                  </span>
                )
              )}
            </div>
          );
          break;

        case "projects":
        case "work-list":
          out(
            <div className="space-y-1">
              <Dim>{projects.length} repositories · run </Dim>
              <Em>open &lt;id&gt;</Em>
              <Dim> to inspect</Dim>
              <div className="mt-2 space-y-1">
                {projects.map((p, i) => (
                  <button
                    key={p.id}
                    onClick={() => runCommand(`open ${p.id}`)}
                    className="block w-full text-left hover:bg-primary/10"
                  >
                    <Dim>{String(i + 1).padStart(2, "0")} </Dim>
                    <span className="text-primary">drwxr-xr-x</span>{" "}
                    <span className="text-amber">{p.id.padEnd(26)}</span>{" "}
                    <span>{p.title}</span>
                  </button>
                ))}
              </div>
            </div>
          );
          break;

        case "open":
        case "cat": {
          const p =
            projects.find((x) => x.id === arg) ||
            projects[Number(arg) - 1];
          if (!p) {
            out(
              <span className="text-destructive">
                open: no such project: {arg || "(none)"} — try `projects`
              </span>
            );
            break;
          }
          out(
            <div className="max-w-2xl space-y-2 border-l-2 border-primary/40 pl-4">
              <div className="text-lg text-primary">{p.title}</div>
              <div className="text-muted-foreground">
                {p.startDate}
                {p.endDate ? ` – ${p.endDate}` : ""}
              </div>
              <p>{p.detailedDescription}</p>
              <div>
                <Key>stack</Key>
                <Dim>: </Dim>
                {p.technologies.join(", ")}
              </div>
              <div className="flex gap-4 pt-1">
                {p.liveUrl && (
                  <button
                    onClick={() => openLink(p.liveUrl!)}
                    className="text-primary underline-offset-2 hover:underline"
                  >
                    ↗ live demo
                  </button>
                )}
                {p.github && (
                  <button
                    onClick={() => openLink(p.github!)}
                    className="text-primary underline-offset-2 hover:underline"
                  >
                    ↗ source
                  </button>
                )}
              </div>
            </div>
          );
          break;
        }

        case "experience":
        case "work":
          out(
            <div className="space-y-4">
              {experiences.map((e) => (
                <div key={e.company} className="border-l-2 border-amber/40 pl-4">
                  <div>
                    <span className="text-primary">{e.company}</span>{" "}
                    <Dim>
                      — {e.title} · {e.startDate} → {e.endDate}
                    </Dim>
                  </div>
                  <ul className="mt-1 space-y-0.5">
                    {e.achievements.map((a, i) => (
                      <li key={i} className="text-muted-foreground">
                        <span className="text-primary">▸</span> {a.text}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-1 text-xs text-amber">
                    {e.technologies.join(" · ")}
                  </div>
                </div>
              ))}
            </div>
          );
          break;

        case "skills":
        case "stack":
          out(
            <div className="space-y-1">
              {skillGroups.map((g) => (
                <div key={g.category}>
                  <span className="text-amber">
                    {g.category.padEnd(12)}
                  </span>
                  <Dim> :: </Dim>
                  <span>{g.skills.join("  ")}</span>
                </div>
              ))}
            </div>
          );
          break;

        case "stats":
        case "coding":
          out(
            <div className="space-y-1">
              {codingProfiles.map((c) => {
                const frac = Math.min(1, GAUGE[c.platform] ?? 0.6);
                return (
                  <button
                    key={c.platform}
                    onClick={() => openLink(c.url)}
                    className="block w-full text-left hover:bg-primary/10"
                  >
                    <span className="text-amber">
                      {c.platform.padEnd(14)}
                    </span>
                    <span className="text-primary">
                      {bar(frac)}
                    </span>{" "}
                    <span>{c.stat.toLocaleString()}</span>{" "}
                    <Dim>{c.detail}</Dim>
                  </button>
                );
              })}
            </div>
          );
          break;

        case "education":
          out(
            <div className="space-y-2">
              {education.map((e) => (
                <div key={e.degree}>
                  <span className="text-primary">{e.degree}</span>{" "}
                  <Dim>— {e.institution} ({e.duration})</Dim>
                </div>
              ))}
              <div className="pt-1 text-amber">// honors</div>
              {achievements.map((a) => (
                <div key={a.title} className="text-muted-foreground">
                  <span className="text-primary">★</span> {a.title}
                  {a.date ? ` (${a.date})` : ""}
                </div>
              ))}
            </div>
          );
          break;

        case "contact":
          out(
            <div className="space-y-1">
              <button
                onClick={() => openLink("mailto:its.yash.kumar23@gmail.com")}
                className="block text-left hover:bg-primary/10"
              >
                <Key>email   </Key> <Dim>:</Dim> its.yash.kumar23@gmail.com
              </button>
              <button
                onClick={() => openLink("https://github.com/its-kumar-yash")}
                className="block text-left hover:bg-primary/10"
              >
                <Key>github  </Key> <Dim>:</Dim> @its-kumar-yash
              </button>
              <button
                onClick={() =>
                  openLink("https://www.linkedin.com/in/its-kumar-yash/")
                }
                className="block text-left hover:bg-primary/10"
              >
                <Key>linkedin</Key> <Dim>:</Dim> Yash Kumar
              </button>
            </div>
          );
          break;

        case "resume": {
          const a = document.createElement("a");
          a.href = "/Yash-Kumar-Resume.pdf";
          a.download = "Yash-Kumar-Resume.pdf";
          a.click();
          out(
            <span>
              <span className="text-primary">⤓</span> downloading{" "}
              <span className="text-amber">Yash-Kumar-Resume.pdf</span> …
            </span>
          );
          break;
        }

        case "github":
          openLink("https://github.com/its-kumar-yash");
          out(<Dim>opening github.com/its-kumar-yash …</Dim>);
          break;
        case "leetcode":
          openLink("https://leetcode.com/its-kumar-yash/");
          out(<Dim>opening leetcode.com/its-kumar-yash …</Dim>);
          break;
        case "linkedin":
          openLink("https://www.linkedin.com/in/its-kumar-yash/");
          out(<Dim>opening linkedin.com/in/its-kumar-yash …</Dim>);
          break;

        case "theme":
          setTheme(theme === "dark" ? "light" : "dark");
          out(<Dim>theme → {theme === "dark" ? "light" : "dark"}</Dim>);
          break;

        case "date":
          out(<span>{new Date().toString()}</span>);
          break;

        case "echo":
          out(<span>{arg}</span>);
          break;

        case "sudo":
          out(
            <span className="text-destructive">
              [sudo] password for yash: ✗ nice try — you don&apos;t have the
              clearance for that 😏
            </span>
          );
          break;

        case "clear":
          setLines([]);
          return;

        default:
          out(
            <span className="text-destructive">
              zsh: command not found: {cmd} — type <Em>help</Em>
            </span>
          );
      }
    },
    [out, setTheme, theme]
  );

  // -- boot once -------------------------------------------------------
  useEffect(() => {
    if (booted.current) return;
    booted.current = true;
    out(<Dim>booting portfolio.sh …</Dim>);
    const t = setTimeout(() => {
      out(<Neofetch />);
      out(
        <div className="text-muted-foreground">
          Welcome. Type <Em>help</Em> to see commands, or click one below.
        </div>
      );
    }, 450);
    return () => clearTimeout(t);
  }, [out]);

  // -- clock -----------------------------------------------------------
  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // -- autoscroll + focus ---------------------------------------------
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = () => {
    const v = input;
    runCommand(v);
    if (v.trim()) setCmdHistory((h) => [...h, v.trim()]);
    setHistIdx(-1);
    setInput("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!cmdHistory.length) return;
      const idx = histIdx < 0 ? cmdHistory.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(idx);
      setInput(cmdHistory[idx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx < 0) return;
      const idx = histIdx + 1;
      if (idx >= cmdHistory.length) {
        setHistIdx(-1);
        setInput("");
      } else {
        setHistIdx(idx);
        setInput(cmdHistory[idx]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const all = [
        "help", "about", "whoami", "projects", "open", "experience",
        "skills", "stats", "education", "contact", "resume", "neofetch",
        "github", "leetcode", "linkedin", "theme", "clear", "date", "echo",
      ];
      const m = all.find((c) => c.startsWith(input.trim().toLowerCase()));
      if (m) setInput(m + " ");
    }
  };

  const chips = ["help", "about", "projects", "experience", "skills", "stats", "education", "contact", "resume"];

  return (
    <main className="min-h-screen px-3 py-3 sm:px-6 sm:py-6">
      <div
        className="mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-5xl flex-col overflow-hidden rounded-md border border-border bg-card/70 backdrop-blur-sm sm:min-h-[calc(100vh-3rem)]"
        onClick={() => inputRef.current?.focus()}
      >
        {/* title bar */}
        <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-3 py-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          <span className="mx-auto text-xs text-muted-foreground">
            yash@portfolio: ~ — zsh — 80×24
          </span>
        </div>

        {/* scrollback */}
        <div className="flex-1 space-y-2 overflow-y-auto p-4 text-sm leading-relaxed sm:p-6">
          {lines.map((l) =>
            l.kind === "cmd" ? (
              <div key={l.id} className="flex gap-2">
                <span className="shrink-0">
                  <span className="text-primary">yash@portfolio</span>
                  <span className="text-muted-foreground">:</span>
                  <span className="text-amber">~</span>
                  <span className="text-muted-foreground">$</span>
                </span>
                <span className="break-all">{l.cmd}</span>
              </div>
            ) : (
              <div key={l.id}>{l.node}</div>
            )
          )}

          {/* live input line */}
          <div className="flex gap-2">
            <span className="shrink-0">
              <span className="text-primary">yash@portfolio</span>
              <span className="text-muted-foreground">:</span>
              <span className="text-amber">~</span>
              <span className="text-muted-foreground">$</span>
            </span>
            <div className="relative flex-1">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                spellCheck={false}
                autoComplete="off"
                aria-label="terminal command input"
                className="w-full bg-transparent text-foreground caret-transparent outline-none"
              />
              {/* fake block caret positioned after text */}
              <span
                className="pointer-events-none absolute top-0 inline-block h-[1.2em] w-[0.55em] animate-[blink_1.05s_step-end_infinite] bg-primary"
                style={{ left: `${input.length}ch` }}
              />
            </div>
          </div>
          <div ref={endRef} />
        </div>

        {/* command chips */}
        <div className="flex flex-wrap gap-2 border-t border-border px-4 py-2 sm:px-6">
          {chips.map((c) => (
            <button
              key={c}
              onClick={() => {
                runCommand(c);
                inputRef.current?.focus();
              }}
              className="border border-border px-2 py-0.5 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {c}
            </button>
          ))}
        </div>

        {/* status footer */}
        <div className="flex items-center justify-between border-t border-border bg-muted/40 px-3 py-1 text-xs">
          <div className="flex items-center gap-2">
            <span className="bg-primary px-2 font-bold text-primary-foreground">
              INSERT
            </span>
            <span className="text-muted-foreground">portfolio.sh</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <span className="hidden sm:inline">utf-8</span>
            <span>Ln {lines.length}</span>
            <span className="text-amber">{clock}</span>
          </div>
        </div>
      </div>
    </main>
  );
}
