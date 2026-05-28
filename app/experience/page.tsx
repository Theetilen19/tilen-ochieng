"use client";
import React from "react";
import { motion } from "framer-motion";

const timeline = [
    {
        year: "2026 to date",
        role: "Senior Full Stack Engineer",
        org: "PrimeLink Technologies",
        description:
            "Leading architecture and development of a microservices platform serving 200K+ users. Implemented real-time data pipelines, improved deployment velocity by 3x, and mentored a team of 6 engineers.",
        achievements: [
            "Reduced API latency by 40% through caching and query optimization",
            "Designed and shipped multi-tenant SaaS architecture",
            "Led migration from monolith to microservices",
        ],
    },
    {
        year: "2026",
        role: "Lead Frontend Engineer",
        org: "SmartKiosk",
        description:
            "Built the frontend for a kiosk management SaaS from zero to production. Led the adoption of Next.js, implemented PWA capabilities, and established the design system.",
        achievements: [
            "Built offline-first PWA used across 500+ kiosk locations",
            "Created a component library with 60+ reusable components",
            "Improved Lighthouse score from 45 to 96",
        ],
    },
    {
        year: "2021–2025",
        role: "Software Engineer",
        org: "Various Startups & Consultancies",
        description:
            "Full-stack development across e-commerce, fintech, and health-tech verticals. Gained deep experience with diverse tech stacks and rapid prototyping.",
        achievements: [
            "Delivered 15+ client projects on time and within budget",
            "Built payment integrations handling $2M+ monthly volume",
            "Contributed to 3 successful product launches",
        ],
    },
];

const testimonials = [
    {
        name: "Lonnex Njenga",
        title: "CTO, PrimeLink",
        quote:
            "Tilen shipped high-quality features under tight deadlines and improved our platform's reliability significantly. His architectural decisions saved us months of refactoring.",
        avatar: "LC",
    },
    {
        name: "Job Oyamo",
        title: "Product Lead, SmartKiosk",
        quote:
            "His attention to UX and performance transformed our user engagement metrics. The PWA he built became our most-praised feature across all customer feedback.",
        avatar: "JO",
    },
];

export default function ExperiencePage() {
    return (
        <div className="page-enter px-4 sm:px-8 lg:px-20 py-12">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-3xl sm:text-4xl font-bold section-title">
                        Experience
                    </h1>
                    <p className="mt-6 text-slate-400 max-w-2xl leading-relaxed">
                        My professional journey and the impact I&apos;ve made along the way.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="mt-12 relative">
                    {/* Vertical line */}
                    <div className="hidden sm:block absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/30 via-violet-500/30 to-transparent" />

                    <div className="space-y-8">
                        {timeline.map((item, i) => (
                            <motion.div
                                key={item.role}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + i * 0.15 }}
                                className="flex gap-6"
                            >
                                {/* Timeline dot */}
                                <div className="hidden sm:flex flex-col items-center pt-2">
                                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 ring-4 ring-cyan-500/10" />
                                </div>

                                {/* Card */}
                                <div className="glass-card flex-1">
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                                        <div>
                                            <h3 className="text-lg font-semibold">{item.role}</h3>
                                            <div className="text-sm text-violet-300">{item.org}</div>
                                        </div>
                                        <span className="text-sm font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full w-fit">
                                            {item.year}
                                        </span>
                                    </div>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        {item.description}
                                    </p>
                                    <ul className="mt-4 space-y-2">
                                        {item.achievements.map((a) => (
                                            <li
                                                key={a}
                                                className="flex items-start gap-2 text-sm text-slate-300"
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                                                {a}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Testimonials */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-20"
                >
                    <h2 className="text-2xl font-semibold section-title mb-8">
                        Testimonials
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={t.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 + i * 0.15 }}
                                className="glass-card"
                            >
                                <svg
                                    className="w-8 h-8 text-cyan-500/30 mb-3"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10H0z" />
                                </svg>
                                <blockquote className="text-slate-300 leading-relaxed italic">
                                    &ldquo;{t.quote}&rdquo;
                                </blockquote>
                                <div className="mt-4 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 flex items-center justify-center text-sm font-bold text-white">
                                        {t.avatar}
                                    </div>
                                    <div>
                                        <div className="font-medium text-sm">{t.name}</div>
                                        <div className="text-xs text-slate-500">{t.title}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            </div>
        </div>
    );
}
