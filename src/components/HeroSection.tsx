"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import AnimatedText from "@/components/AnimatedText";
import { ease, fadeUp, staggerContainer } from "@/lib/motion";

const links = [
  { label: "View work", href: "#projects", icon: ArrowDown, internal: true },
  { label: "Résumé", href: "/Yash-Kumar-Resume.pdf", icon: Download, download: true },
  { label: "GitHub", href: "https://github.com/its-kumar-yash", icon: ArrowUpRight },
  { label: "LeetCode", href: "https://leetcode.com/its-kumar-yash/", icon: ArrowUpRight },
];

const titleBlock = [
  { k: "Project", v: "Portfolio / 2026" },
  { k: "Drawn by", v: "Yash Kumar" },
  { k: "Discipline", v: "Software Eng. / AI" },
  { k: "Employer", v: "Urban Company" },
  { k: "Location", v: "New Delhi, IN" },
  { k: "Scale", v: "1:1" },
  { k: "Sheet", v: "01 / 07" },
  { k: "Rev", v: "A" },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center py-24"
    >
      {/* top ruler */}
      <div className="absolute inset-x-0 top-0 hidden h-7 items-end border-b border-dashed border-border md:flex">
        <div
          className="h-2 w-full opacity-50"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, var(--border) 0 1px, transparent 1px 40px)",
          }}
        />
      </div>
      <span className="mono-label absolute left-4 top-9 hidden md:block">0,0</span>

      <div className="container mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* left: schematic identity */}
          <div className="lg:col-span-8">
            <div className="mono-label text-primary">
              FIG.01 — Identity · Lat 28.7 Lng 77.1
            </div>

            <div className="ticked frame-dashed mt-3 inline-block px-5 py-4 sm:px-7 sm:py-6">
              <h1 className="display text-[15vw] leading-[0.85] sm:text-[12vw] lg:text-[8.5rem]">
                <AnimatedText text="YASH" by="char" animateOnMount stagger={0.05} className="block" />
                <span className="block">
                  <AnimatedText text="KUMAR" by="char" animateOnMount stagger={0.05} delay={0.2} className="inline-block" />
                  <motion.span
                    className="text-primary"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    .
                  </motion.span>
                </span>
              </h1>
            </div>

            {/* dimension line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-4 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-widest text-primary"
            >
              <span>├</span>
              <span className="h-px flex-1 bg-primary/40" />
              <span className="whitespace-nowrap text-muted-foreground">
                Software Engineer / AI
              </span>
              <span className="h-px flex-1 bg-primary/40" />
              <span>┤</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6, ease: ease.smooth }}
              className="mt-6 max-w-xl leading-relaxed text-muted-foreground"
            >
              I engineer high-impact systems at scale — OTA microfrontend release
              pipelines, third-party integrations, and AI-driven products — and
              keep my edge sharp through competitive programming.
            </motion.p>

            {/* links */}
            <motion.nav
              variants={staggerContainer(0.06, 1)}
              initial="hidden"
              animate="visible"
              className="mt-8 flex flex-wrap gap-x-7 gap-y-3"
            >
              {links.map((l) => {
                const Icon = l.icon;
                return (
                  <motion.a
                    key={l.label}
                    variants={fadeUp}
                    href={l.href}
                    {...(l.download ? { download: true } : {})}
                    {...(!l.internal && !l.download
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    data-cursor="hover"
                    className="link-underline group inline-flex items-center gap-1.5 font-mono text-sm uppercase tracking-wider"
                  >
                    {l.label}
                    <Icon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.a>
                );
              })}
            </motion.nav>
          </div>

          {/* right: title block */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.6, ease: ease.smooth }}
            className="lg:col-span-4"
          >
            <div className="frame-dashed">
              <div className="border-b border-dashed border-border px-3 py-2">
                <span className="mono-label text-primary">Title Block</span>
              </div>
              <div className="grid grid-cols-2">
                {titleBlock.map((row, i) => (
                  <div
                    key={row.k}
                    data-cursor="hover"
                    className={`px-3 py-2.5 transition-colors hover:bg-primary/5 ${
                      i % 2 === 0 ? "border-r border-dashed border-border" : ""
                    } ${i < titleBlock.length - 2 ? "border-b border-dashed border-border" : ""}`}
                  >
                    <div className="mono-label text-[0.6rem]">{row.k}</div>
                    <div className="mt-0.5 text-sm">{row.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: ease.inOut }}
          className="mono-label flex flex-col items-center gap-1"
        >
          Scroll
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
