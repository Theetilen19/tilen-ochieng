"use client";
import React from "react";
import { motion } from "framer-motion";

const skillCategories = [
    {
        category: "Frontend",
        icon: "🎨",
        items: [
            { name: "React / Next.js", level: 95 },
            { name: "TypeScript", level: 90 },
            { name: "Tailwind CSS", level: 92 },
            { name: "Framer Motion", level: 85 },
        ],
    },
    {
        category: "Backend",
        icon: "⚙️",
        items: [
            { name: "Node.js / Express", level: 90 },
            { name: "NestJS", level: 82 },
            { name: "Laravel / PHP", level: 80 },
            { name: "REST & GraphQL", level: 88 },
        ],
    },
    {
        category: "Databases",
        icon: "🗄️",
        items: [
            { name: "PostgreSQL", level: 90 },
            { name: "MySQL", level: 85 },
            { name: "MongoDB", level: 78 },
            { name: "Redis", level: 82 },
        ],
    },
    {
        category: "DevOps & Cloud",
        icon: "☁️",
        items: [
            { name: "Docker / K8s", level: 85 },
            { name: "AWS / GCP", level: 80 },
            { name: "CI/CD Pipelines", level: 88 },
            { name: "Terraform", level: 72 },
        ],
    },
    {
        category: "Tools & Design",
        icon: "🧰",
        items: [
            { name: "Git / GitHub", level: 95 },
            { name: "Figma", level: 75 },
            { name: "Design Systems", level: 82 },
            { name: "Accessibility", level: 85 },
        ],
    },
    {
        category: "PWA & Mobile",
        icon: "📱",
        items: [
            { name: "Service Workers", level: 88 },
            { name: "IndexedDB", level: 80 },
            { name: "Push Notifications", level: 78 },
            { name: "Responsive Design", level: 95 },
        ],
    },
];

const services = [
    {
        icon: "💻",
        title: "Full Stack Development",
        description: "End-to-end web applications built with modern frameworks and best practices.",
    },
    {
        icon: "🚀",
        title: "SaaS Development",
        description: "Scalable SaaS products with multi-tenancy, billing, and analytics built in.",
    },
    {
        icon: "📲",
        title: "PWA Development",
        description: "Progressive web apps with offline support, push notifications, and native feel.",
    },
    {
        icon: "🔗",
        title: "API Integration",
        description: "RESTful and GraphQL APIs designed for performance, security, and maintainability.",
    },
    {
        icon: "🎯",
        title: "UI/UX Design",
        description: "Beautiful, accessible interfaces crafted with design systems and user research.",
    },
    {
        icon: "🏗️",
        title: "System Architecture",
        description: "Microservices, event-driven design, and infrastructure-as-code for scale.",
    },
];

function SkillBar({ level, delay }: { level: number; delay: number }) {
    const [width, setWidth] = React.useState(0);
    React.useEffect(() => {
        const t = setTimeout(() => setWidth(level), delay * 1000 + 300);
        return () => clearTimeout(t);
    }, [level, delay]);

    return (
        <div className="skill-bar">
            <div className="skill-bar-fill" style={{ width: `${width}%` }} />
        </div>
    );
}

export default function SkillsPage() {
    return (
        <div className="page-enter px-4 sm:px-8 lg:px-20 py-12">
            <div className="max-w-6xl mx-auto">
                {/* Skills header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-3xl sm:text-4xl font-bold section-title">
                        Skills & Services
                    </h1>
                    <p className="mt-6 text-slate-400 max-w-2xl leading-relaxed">
                        Technologies I work with and services I offer to help bring your
                        ideas to life.
                    </p>
                </motion.div>

                {/* Skills grid */}
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((cat, ci) => (
                        <motion.div
                            key={cat.category}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * ci }}
                            className="glass-card"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <span className="text-2xl">{cat.icon}</span>
                                <h3 className="font-semibold text-lg">{cat.category}</h3>
                            </div>
                            <div className="space-y-3">
                                {cat.items.map((item, ii) => (
                                    <div key={item.name}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-slate-300">{item.name}</span>
                                            <span className="text-slate-500 text-xs">{item.level}%</span>
                                        </div>
                                        <SkillBar level={item.level} delay={ci * 0.1 + ii * 0.05} />
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Services */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-20"
                >
                    <h2 className="text-2xl font-semibold section-title mb-8">
                        Services I Offer
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((s, i) => (
                            <motion.div
                                key={s.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 + i * 0.1 }}
                                className="glass-card group cursor-default"
                            >
                                <span className="text-3xl block mb-3 group-hover:scale-110 transition-transform duration-300 inline-block">
                                    {s.icon}
                                </span>
                                <h3 className="font-semibold text-base">{s.title}</h3>
                                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                                    {s.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
