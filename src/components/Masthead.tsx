"use client";

import Ticker from "./Ticker";

const index = [
  { label: "The Front Page", href: "#home" },
  { label: "Career", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "The Toolbox", href: "#skills" },
  { label: "Market Watch", href: "#coding" },
  { label: "Record", href: "#education" },
  { label: "Classifieds", href: "#contact" },
];

export default function Masthead() {
  return (
    <header className="relative z-10">
      {/* edition line */}
      <div className="flex flex-wrap items-center justify-between gap-1 px-1 py-1 text-xs">
        <span className="kicker">Vol. XXVI · No. 06</span>
        <span className="kicker hidden sm:inline">New Delhi · Est. 2021</span>
        <span className="kicker">Price: Free · Weather: Shipping ☼</span>
      </div>

      {/* masthead title */}
      <div className="rule-thick border-b-2 border-[var(--rule)] pt-2">
        <h1 className="font-masthead text-center text-6xl leading-[0.9] sm:text-8xl lg:text-9xl">
          The Daily Commit
        </h1>
        <div className="mt-2 flex items-center justify-center gap-3 border-t border-[var(--rule)] py-1.5 text-center">
          <span className="kicker">
            Software Engineering · Systems · Artificial Intelligence
          </span>
        </div>
      </div>

      {/* index / section nav */}
      <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 border-b-2 border-[var(--rule)] py-2">
        <span className="kicker text-primary">Inside this edition:</span>
        {index.map((it) => (
          <a
            key={it.href}
            href={it.href}
            className="link-underline text-sm font-bold"
          >
            {it.label}
          </a>
        ))}
      </nav>

      <Ticker />
    </header>
  );
}
