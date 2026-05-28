"use client";
import React from "react";
import { motion } from "framer-motion";

const projects = [
    {
        id: "smartkiosk",
        title: "SmartKiosk SaaS Platform",
        description:
            "An end-to-end kiosk management SaaS enabling remote updates, secure payments, analytics, and offline-first experiences.",
        stack: ["Next.js", "Node.js", "PostgreSQL", "Cloudflare"],
        live: "https://smartkiosk.example.com",
        repo: "https://github.com/organization/smartkiosk",
        color: "from-cyan-500/20 to-blue-600/20",
        borderColor: "hover:border-cyan-500/30",
    },
    {
        id: "primelink",
        title: "PrimeLink Technologies",
        description:
            "Platform and integrations for remote device orchestration and secure data pipelines built for enterprise scale.",
        stack: ["React", "NestJS", "Docker", "AWS"],
        live: "https://primelink.example.com",
        repo: "https://github.com/organization/primelink",
        color: "from-violet-500/20 to-purple-600/20",
        borderColor: "hover:border-violet-500/30",
    },
    {
        id: "insurance",
        title: "Insurance Management System",
        description:
            "Claims processing and policy administration system with rule-based underwriting and audit trails.",
        stack: ["Laravel", "PostgreSQL", "Redis"],
        live: "",
        repo: "https://github.com/organization/insurance-system",
        color: "from-emerald-500/20 to-teal-600/20",
        borderColor: "hover:border-emerald-500/30",
    },
    {
        id: "analytics",
        title: "Real-Time Analytics Dashboard",
        description:
            "A live analytics platform with real-time charting, alerting, and data pipeline visualization for operations teams.",
        stack: ["React", "D3.js", "WebSocket", "Redis"],
        live: "https://analytics.example.com",
        repo: "https://github.com/organization/analytics-dash",
        color: "from-amber-500/20 to-orange-600/20",
        borderColor: "hover:border-amber-500/30",
    },
];

export default function ProjectsPage() {
    return (
        <div className="page-enter px-4 sm:px-8 lg:px-20 py-12">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-3xl sm:text-4xl font-bold section-title">
                        Projects
                    </h1>
                    <p className="mt-6 text-slate-400 max-w-2xl leading-relaxed">
                        A selection of projects I&apos;ve built and contributed to — from
                        SaaS platforms to enterprise systems.
                    </p>
                </motion.div>

                {/* Project grid */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((p, i) => (
                        <motion.article
                            key={p.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 * i }}
                            className={`glass-card group transition-all duration-300 ${p.borderColor}`}
                        >
                            {/* Color accent bar */}
                            <div
                                className={`h-1 w-16 rounded-full bg-gradient-to-r ${p.color} mb-4`}
                            />
                            <h3 className="text-lg font-semibold group-hover:text-cyan-300 transition-colors">
                                {p.title}
                            </h3>
                            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                                {p.description}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {p.stack.map((t) => (
                                    <span
                                        key={t}
                                        className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/5"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-5 flex items-center gap-4 text-sm">
                                {p.live && (
                                    <a
                                        href={p.live}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 transition-colors"
                                    >
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M7 0a7 7 0 100 14A7 7 0 007 0zM1 7a6 6 0 1112 0A6 6 0 011 7z" /><path d="M6.5 3.5v4l3 1.5-.5 1-3.5-1.75V3.5h1z" /></svg>
                                        Live Demo
                                    </a>
                                )}
                                <a
                                    href={p.repo}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-300 transition-colors"
                                >
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
                                    GitHub
                                </a>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </div>
    );
}
