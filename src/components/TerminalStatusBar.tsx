"use client";

import { useEffect, useState } from "react";

const SECTION_PATH: Record<string, string> = {
  home: "~",
  experience: "~/experience",
  projects: "~/projects",
  "skills-section": "~/skills",
  coding: "~/coding",
  education: "~/education",
  contact: "~/contact",
};

export default function TerminalStatusBar() {
  const [path, setPath] = useState("~");
  const [clock, setClock] = useState("");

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

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && SECTION_PATH[e.target.id]) {
            setPath(SECTION_PATH[e.target.id]);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));

    return () => {
      clearInterval(id);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="fixed bottom-0 left-0 z-40 flex w-full items-center justify-between border-t border-border bg-card/90 px-3 py-1 font-mono text-xs backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <span className="bg-primary px-2 py-0.5 font-bold text-primary-foreground">
          NORMAL
        </span>
        <span className="text-muted-foreground">
          <span className="text-primary">yash@portfolio</span>:{path}
        </span>
      </div>
      <div className="flex items-center gap-4 text-muted-foreground">
        <span className="hidden sm:inline">utf-8</span>
        <span className="hidden sm:inline">main*</span>
        <span className="text-amber">{clock}</span>
      </div>
    </div>
  );
}
