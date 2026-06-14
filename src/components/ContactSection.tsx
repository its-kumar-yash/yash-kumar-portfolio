"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import SectionBanner from "./SectionBanner";
import { fadeUp, viewportOnce } from "@/lib/motion";

const corrLink =
  "link-underline font-bold hover:text-primary";

const listings: { head: string; body: React.ReactNode }[] = [
  {
    head: "WANTED",
    body: "Interesting problems worth solving. Generous curiosity offered in return.",
  },
  {
    head: "FOR HIRE",
    body: "Software engineer, systems & AI. References across this edition.",
  },
  {
    head: "CORRESPONDENCE",
    body: (
      <>
        Email{" "}
        <a href="mailto:its.yash.kumar23@gmail.com" className={corrLink}>
          its.yash.kumar23@gmail.com
        </a>{" "}
        · GitHub{" "}
        <a
          href="https://github.com/its-kumar-yash"
          target="_blank"
          rel="noopener noreferrer"
          className={corrLink}
        >
          @its-kumar-yash
        </a>{" "}
        · LinkedIn{" "}
        <a
          href="https://www.linkedin.com/in/its-kumar-yash/"
          target="_blank"
          rel="noopener noreferrer"
          className={corrLink}
        >
          Yash Kumar
        </a>
        .
      </>
    ),
  },
];

const field =
  "rounded-none border-0 border-b border-[var(--border)] bg-transparent px-0 font-serif text-foreground shadow-none placeholder:text-foreground/45 focus-visible:border-primary focus-visible:ring-0 dark:bg-transparent";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormState({ ...formState, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      // tolerate a non-JSON (e.g. HTML error) response without crashing
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          typeof data?.error === "string"
            ? data.error
            : "The press jammed — please try again."
        );
      }
      setIsSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 4000);
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "The press jammed — please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-8">
      <SectionBanner kicker="Page 7 · Classifieds" title="Letters & Listings" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* classifieds */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:col-span-5"
        >
          <div className="cols-2 cols gap-6">
            {listings.map((l) => (
              <div key={l.head} className="mb-4 break-inside-avoid">
                <span className="headline text-lg">{l.head} —</span>{" "}
                <span className="text-[0.95rem] leading-snug">{l.body}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* letter to the editor */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="border-2 border-[var(--rule)] p-5 lg:col-span-7"
        >
          <h3 className="headline border-b border-[var(--rule)] pb-2 text-2xl">
            Submit a Letter to the Editor
          </h3>

          {isSubmitted ? (
            <div className="mt-4 flex items-center gap-3 border border-primary/50 p-4 text-primary">
              <CheckCircle className="h-5 w-5" />
              <p>Your letter is received — expect a reply by next edition.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="kicker">From</label>
                  <Input
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className={`mt-1 ${field}`}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="kicker">Return address</label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className={`mt-1 ${field}`}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="kicker">Your letter</label>
                <Textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Dear Editor,"
                  rows={4}
                  required
                  className={`mt-1 resize-none ${field}`}
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="border-2 border-[var(--rule)] bg-primary px-6 py-2 font-bold uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {isSubmitting ? "Setting type…" : "Send to press →"}
              </button>
            </form>
          )}
        </motion.div>
      </div>

      <footer className="mt-10 border-t-[3px] border-[var(--rule)] pt-3 text-center">
        <p className="font-masthead text-2xl">The Daily Commit</p>
        <p className="byline mt-1 text-xs">
          © {new Date().getFullYear()} · Printed in New Delhi · Set in Playfair &
          PT Serif · All rights reserved
        </p>
      </footer>
    </section>
  );
}
