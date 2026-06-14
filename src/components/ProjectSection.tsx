"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";
import type { Project } from "@/data/types";
import SectionBanner from "./SectionBanner";
import { fadeUp, viewportOnce } from "@/lib/motion";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

// newest-first ordering by start date ("MMM YYYY")
function startScore(p: Project) {
  const [mon, year] = p.startDate.toLowerCase().split(" ");
  const m = MONTHS.indexOf(mon.slice(0, 3));
  return Number(year) * 12 + (m >= 0 ? m : 0);
}

const orderedProjects = [...projects].sort((a, b) => startScore(b) - startScore(a));

export default function ProjectSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);

  const openProject = (p: Project) => {
    setSelected(p);
    setOpen(true);
  };

  return (
    <section id="projects" className="border-b-2 border-[var(--rule)] py-8">
      <SectionBanner kicker="Page 3 · The Projects Gazette" title="Built & In Print" />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {orderedProjects.map((p, i) => (
          <motion.button
            key={p.id}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            onClick={() => openProject(p)}
            className="group block w-full border border-[var(--rule)] p-4 text-left transition-colors hover:bg-secondary"
          >
            <div className="flex items-center justify-between">
              <span className="kicker text-primary">No. {String(i + 1).padStart(2, "0")}</span>
              <span className="kicker">
                {p.startDate}
                {p.endDate ? `–${p.endDate}` : ""}
              </span>
            </div>

            <h3 className="headline mt-1 text-2xl leading-tight group-hover:text-primary">
              {p.title}
            </h3>

            {p.image && (
              <div className="halftone my-3 aspect-[16/10] overflow-hidden border border-[var(--rule)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            )}

            <p className="byline text-[0.95rem] leading-snug">{p.description}</p>

            <div className="mt-3 flex items-center justify-between border-t border-dotted border-[var(--border)] pt-2">
              <span className="byline text-xs">
                {p.technologies.slice(0, 3).join(" · ")}
              </span>
              <span className="kicker text-primary">Read more →</span>
            </div>
          </motion.button>
        ))}
      </div>

      <ProjectCard project={selected} open={open} onOpenChange={setOpen} />
    </section>
  );
}
