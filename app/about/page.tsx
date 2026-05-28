"use client";
import React from "react";
import { motion } from "framer-motion";

const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
};

const quickFacts = [
    { icon: "📍", label: "Location", value: "Remote — Mombasa, Kenya" },
    { icon: "💼", label: "Available for", value: "Full-time, Contract, Advisory" },
    { icon: "🛠️", label: "Stack", value: "React, Next.js, Node, PostgreSQL, Docker, AWS/GCP" },
    { icon: "🎓", label: "Education", value: "Bachelor of Technology in Information Technology" },
];

export default function AboutPage() {
    return (
        <div className="page-enter px-4 sm:px-8 lg:px-20 py-12">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div variants={fadeIn} initial="hidden" animate="show">
                    <h1 className="text-3xl sm:text-4xl font-bold section-title">
                        About Me
                    </h1>
                    <p className="mt-6 text-slate-400 max-w-2xl leading-relaxed">
                        Get to know more about who I am, my journey, and what drives me
                        as a developer.
                    </p>
                </motion.div>

                {/* Content */}
                <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main bio */}
                    <motion.div
                        variants={fadeIn}
                        initial="hidden"
                        animate="show"
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-2 glass-card"
                    >
                        <h2 className="text-xl font-semibold mb-4">My Story</h2>
                        <div className="space-y-4 text-slate-300 leading-relaxed">
                            <p>
                                I&apos;m Tilen Ochieng, a Full Stack Developer with 5+ years of
                                experience building production-grade web platforms. I focus on
                                creating resilient systems, performant client experiences, and
                                developer-friendly architectures.
                            </p>
                            <p>
                                My journey began with a curiosity for how things work on the web,
                                which led me to explore everything from frontend frameworks to
                                cloud infrastructure. Today, I specialize in crafting SaaS
                                products that scale and progressive web applications that feel
                                native across all devices.
                            </p>
                            <p>
                                I enjoy mentoring teams, contributing to open source, and
                                continuously pushing the boundaries of what&apos;s possible on the
                                modern web. When I&apos;m not coding, you&apos;ll find me exploring
                                emerging technologies or writing about software architecture.
                            </p>
                        </div>
                        <div className="mt-6">
                            <a
                                href="/cv.pdf"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white text-sm font-medium hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
                            >
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2a.5.5 0 01.5.5v7.793l2.146-2.147a.5.5 0 01.708.708l-3 3a.5.5 0 01-.708 0l-3-3a.5.5 0 11.708-.708L7.5 10.293V2.5A.5.5 0 018 2zM2 13.5a.5.5 0 01.5-.5h11a.5.5 0 010 1h-11a.5.5 0 01-.5-.5z" /></svg>
                                Download CV
                            </a>
                        </div>
                    </motion.div>

                    {/* Quick facts sidebar */}
                    <motion.aside
                        variants={fadeIn}
                        initial="hidden"
                        animate="show"
                        transition={{ delay: 0.3 }}
                        className="glass-card h-fit"
                    >
                        <h3 className="text-lg font-semibold mb-4">Quick Facts</h3>
                        <div className="space-y-4">
                            {quickFacts.map((f) => (
                                <div key={f.label} className="flex items-start gap-3">
                                    <span className="text-xl">{f.icon}</span>
                                    <div>
                                        <div className="text-xs uppercase tracking-wider text-slate-500">
                                            {f.label}
                                        </div>
                                        <div className="text-sm text-slate-300 mt-0.5">
                                            {f.value}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.aside>
                </div>

                {/* Career timeline */}
                <motion.section
                    variants={fadeIn}
                    initial="hidden"
                    animate="show"
                    transition={{ delay: 0.4 }}
                    className="mt-16"
                >
                    <h2 className="text-2xl font-semibold section-title mb-8">
                        Career Journey
                    </h2>
                    <div className="space-y-4">
                        {[
                            {
                                year: "2026 to date",
                                role: "Senior Full Stack Engineer",
                                org: "PrimeLink Technologies",
                                desc: "Leading architecture for microservices platform, shipping features to 200K+ users.",
                            },
                            {
                                year: "2026 to date",
                                role: "Lead Frontend Engineer",
                                org: "SmartKiosk",
                                desc: "Built the frontend for a kiosk management SaaS from 0 to production scale.",
                            },
                            {
                                year: "2021–2025",
                                role: "Software Engineer",
                                org: "Various Startups",
                                desc: "Full-stack development across e-commerce, fintech, and health-tech verticals.",
                            },
                        ].map((item, i) => (
                            <motion.div
                                key={item.role}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                className="glass-card flex flex-col sm:flex-row sm:items-center gap-4"
                            >
                                <div className="text-sm font-mono text-cyan-400 sm:w-36 shrink-0">
                                    {item.year}
                                </div>
                                <div className="h-px sm:h-8 sm:w-px bg-white/10 shrink-0" />
                                <div>
                                    <div className="font-medium">{item.role}</div>
                                    <div className="text-sm text-violet-300">{item.org}</div>
                                    <div className="text-sm text-slate-400 mt-1">{item.desc}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            </div>
        </div>
    );
}
