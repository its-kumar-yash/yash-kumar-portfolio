"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Github, ExternalLink } from "lucide-react";

export type { Project } from "@/data/types";
import type { Project } from "@/data/types";

interface ProjectDialogProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function renderHighlightedText(item: Project["features"][number]) {
  if (!item.highlights || item.highlights.length === 0) return item.text;
  const result: React.ReactNode[] = [];
  let lastIndex = 0;
  const sorted = [...item.highlights].sort(
    (a, b) => item.text.indexOf(a.text) - item.text.indexOf(b.text)
  );
  sorted.forEach((h, i) => {
    const idx = item.text.indexOf(h.text, lastIndex);
    if (idx > lastIndex)
      result.push(
        <React.Fragment key={`t-${i}`}>
          {item.text.substring(lastIndex, idx)}
        </React.Fragment>
      );
    result.push(
      <span key={`h-${i}`} className="font-bold">
        {h.text}
      </span>
    );
    lastIndex = idx + h.text.length;
  });
  if (lastIndex < item.text.length)
    result.push(
      <React.Fragment key="t-end">{item.text.substring(lastIndex)}</React.Fragment>
    );
  return result;
}

/** Project shown as a full newspaper article. */
export default function ProjectCard({
  project,
  open,
  onOpenChange,
}: ProjectDialogProps) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-lenis-prevent
        className="max-h-[88vh] max-w-3xl overflow-y-auto border-2 border-[var(--rule)] bg-card sm:max-w-3xl"
      >
        <DialogHeader>
          <span className="kicker text-primary">The Projects Gazette</span>
          <DialogTitle className="headline text-3xl sm:text-4xl">
            {project.title}
          </DialogTitle>
          <DialogDescription className="byline">
            Filed {project.startDate}
            {project.endDate ? ` – ${project.endDate}` : ""} · By Yash Kumar
          </DialogDescription>
        </DialogHeader>

        <div className="border-t-2 border-[var(--rule)] pt-4">
          {project.image && (
            <figure className="float-none mb-4 sm:float-right sm:ml-5 sm:w-1/2">
              <div className="halftone overflow-hidden border border-[var(--rule)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="byline mt-1 text-xs">
                Fig. — {project.title} in production.
              </figcaption>
            </figure>
          )}

          <p className="dropcap text-[1.02rem] leading-relaxed">
            {project.detailedDescription}
          </p>

          <h4 className="kicker mt-5 border-t border-[var(--rule)] pt-3 text-primary">
            Of note
          </h4>
          <ul className="mt-2 space-y-1.5 text-[1.02rem]">
            {project.features.map((feature, index) => (
              <li key={index} className="flex">
                <span className="mr-2 font-bold text-primary">§</span>
                <span>{renderHighlightedText(feature)}</span>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-sm">
            <span className="kicker">Filed under: </span>
            <span className="byline">{project.technologies.join(", ")}</span>
          </p>

          <div className="mt-5 flex flex-wrap gap-3 border-t border-[var(--rule)] pt-4">
            {project.github && (
              <Button variant="outline" size="sm" asChild>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" /> Read the source
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button size="sm" asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" /> Visit the press
                </a>
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
