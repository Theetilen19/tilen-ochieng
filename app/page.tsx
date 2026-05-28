"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const roles = [
  "Full Stack Developer",
  "PWA Specialist",
  "SaaS Architect",
  "Cloud Engineer",
];

function TypingEffect() {
  const [idx, setIdx] = React.useState(0);
  const [displayed, setDisplayed] = React.useState("");
  const [deleting, setDeleting] = React.useState(false);

  React.useEffect(() => {
    const word = roles[idx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (displayed.length < word.length) {
        timeout = setTimeout(
          () => setDisplayed(word.slice(0, displayed.length + 1)),
          80
        );
      } else {
        timeout = setTimeout(() => setDeleting(true), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(
          () => setDisplayed(displayed.slice(0, -1)),
          40
        );
      } else {
        setDeleting(false);
        setIdx((i) => (i + 1) % roles.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, idx]);

  return (
    <span className="gradient-text">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  );
}

const stats = [
  { value: "8+", label: "Years Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "20+", label: "Happy Clients" },
  { value: "99%", label: "Uptime SLA" },
];

export default function Home() {
  return (
    <div className="page-enter px-4 sm:px-8 lg:px-20 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <section className="min-h-[80vh] flex items-center pt-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-sm uppercase tracking-widest text-cyan-400/80 mb-3">
                Hello, I&apos;m
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight tracking-tight">
                Tilen Ochieng
              </h1>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-black mt-3 h-12 font-mono tracking-wide">
                <TypingEffect />
              </div>
              <p className="mt-5 text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
                I design and build modern, resilient web applications with a
                focus on performance, accessibility, and delightful UX. I help
                teams ship scalable SaaS products and craft progressive web apps
                that feel native across devices.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-medium text-sm hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 2h5v5H2V2zm7 0h5v5H9V2zm-7 7h5v5H2V9zm7 0h5v5H9V9z" /></svg>
                  View Projects
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-cyan-500/30 text-cyan-300 font-medium text-sm hover:bg-cyan-500/10 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M0 4a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H2a2 2 0 01-2-2V4zm2 0l6 4 6-4H2zm0 1.5V12h12V5.5L8 9.5 2 5.5z" /></svg>
                  Contact Me
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative w-64 h-64 sm:w-80 sm:h-80">
                {/* Decorative rings */}
                <div className="absolute inset-0 rounded-full border border-cyan-500/10 animate-pulse" />
                <div className="absolute inset-4 rounded-full border border-violet-500/10" />
                <div className="absolute inset-8 rounded-full bg-gradient-to-br from-cyan-500/10 to-violet-600/10 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl sm:text-6xl font-black gradient-text">TO</div>
                    <div className="text-xs text-slate-500 mt-2 tracking-widest uppercase">Developer</div>
                  </div>
                </div>
                {/* Floating dots */}
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-4 right-4 w-3 h-3 rounded-full bg-cyan-400/40"
                />
                <motion.div
                  animate={{ y: [8, -8, 8] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="absolute bottom-8 left-4 w-2 h-2 rounded-full bg-violet-400/40"
                />
                <motion.div
                  animate={{ x: [-6, 6, -6] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-1/2 right-0 w-2 h-2 rounded-full bg-cyan-300/30"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="pb-16"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="glass-card text-center"
              >
                <div className="text-2xl sm:text-3xl font-bold gradient-text">
                  {s.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-400 mt-1">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
