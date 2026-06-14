"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, ArrowUpRight } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

const dispatches = [
  { label: "Résumé", href: "/Yash-Kumar-Resume.pdf", download: true, icon: Download },
  { label: "GitHub", href: "https://github.com/its-kumar-yash", icon: ArrowUpRight },
  { label: "LeetCode", href: "https://leetcode.com/itsyashkumar23/", icon: ArrowUpRight },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/its-kumar-yash/", icon: ArrowUpRight },
];

const glance = [
  ["Name", "Yash Kumar"],
  ["Beat", "Software Engineer / AI"],
  ["Desk", "Urban Company"],
  ["Bureau", "New Delhi, IN"],
  ["Schooling", "B.Tech CSE · NSUT"],
  ["Filed since", "2021"],
];

export default function LeadStory() {
  return (
    <section id="home" className="border-b-2 border-[var(--rule)] py-6">
      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        {/* lead column */}
        <div className="lg:col-span-8 lg:border-r lg:border-[var(--rule)] lg:pr-8">
          <motion.div variants={fadeUp} className="mb-3 flex items-center justify-between">
            <span className="kicker text-primary">Front Page · Exclusive</span>
            <span className="kicker">By Our Engineering Correspondent</span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="headline text-5xl sm:text-6xl lg:text-7xl"
          >
            Engineer Ships Systems at Scale — and Keeps Score
          </motion.h2>

          <motion.p variants={fadeUp} className="byline mt-3 text-lg">
            A profile of Yash Kumar, the developer turning release pipelines and
            AI experiments into production reality.
          </motion.p>

          <div className="my-4 border-t border-[var(--rule)]" />

          <motion.div variants={fadeUp} className="cols cols-2 text-[1.02rem] leading-relaxed">
            <p className="dropcap">
              <span className="dateline">NEW DELHI —</span> Yash Kumar, a Software
              Engineer at Urban Company, has spent the past year quietly rewiring
              how software reaches millions of users — building an over-the-air
              release system for microfrontends that lifted new-bundle adoption to
              95 percent and cut release time from hours to under fifteen minutes.
            </p>
            <p className="mt-3">
              His work spans the unglamorous and the cutting-edge alike: instant
              rollback flows, a hardened Amazon BMS integration over mutual TLS,
              and design-to-development parity across more than 150 React Native
              components. Off the clock, he is an AI tinkerer and a relentless
              competitive programmer with 1,100-plus problems solved.
            </p>
            <p className="mt-3">
              &ldquo;I like shipping fast, sweating the details, and keeping my edge
              sharp,&rdquo; he says. The full record runs across this edition —
              from the career ledger to the projects gazette.
            </p>
          </motion.div>

          <motion.nav variants={fadeUp} className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {dispatches.map((d) => {
              const Icon = d.icon;
              return (
                <a
                  key={d.label}
                  href={d.href}
                  {...(d.download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
                  className="link-underline inline-flex items-center gap-1 font-bold"
                >
                  {d.label}
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </motion.nav>
        </div>

        {/* AT A GLANCE sidebar */}
        <motion.aside variants={fadeUp} className="lg:col-span-4">
          <div className="border-2 border-[var(--rule)] p-4">
            <h3 className="headline border-b border-[var(--rule)] pb-2 text-center text-2xl">
              At a Glance
            </h3>
            <dl className="mt-3 space-y-2">
              {glance.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 border-b border-dotted border-[var(--border)] pb-1.5">
                  <dt className="kicker">{k}</dt>
                  <dd className="text-right font-bold">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="pull-quote mt-4 py-3 text-center text-xl">
              &ldquo;Learn. Build. Repeat.&rdquo;
            </p>
          </div>
        </motion.aside>
      </motion.div>
    </section>
  );
}
