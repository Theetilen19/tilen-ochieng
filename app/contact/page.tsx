"use client";
import React from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
    const [submitted, setSubmitted] = React.useState(false);

    return (
        <div className="page-enter px-4 sm:px-8 lg:px-20 py-12">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-3xl sm:text-4xl font-bold section-title">
                        Get in Touch
                    </h1>
                    <p className="mt-6 text-slate-400 max-w-2xl leading-relaxed">
                        Have a project in mind or want to collaborate? I&apos;d love to hear
                        from you. Drop me a message and I&apos;ll get back to you shortly.
                    </p>
                </motion.div>

                <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Contact Form */}
                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.currentTarget);
                            const name = formData.get("name") as string;
                            const email = formData.get("email") as string;
                            const subject = formData.get("subject") as string;
                            const message = formData.get("message") as string;

                            // Format the WhatsApp message body
                            const whatsappText = `Hello! My name is ${name} (${email}).\n\n*Subject:* ${subject}\n\n*Message:*\n${message}`;

                            // 254729596966 is the WhatsApp number format based on +254 729 596966
                            const whatsappUrl = `https://wa.me/254729596966?text=${encodeURIComponent(whatsappText)}`;

                            window.open(whatsappUrl, '_blank');
                            setSubmitted(true);
                        }}
                        className="lg:col-span-3 glass-card"
                    >
                        <h2 className="text-lg font-semibold mb-6">Send a Message (via WhatsApp)</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <label className="block">
                                <span className="text-sm text-slate-400">Name</span>
                                <input
                                    name="name"
                                    required
                                    placeholder="Your name"
                                    className="mt-1.5 w-full p-3 rounded-xl bg-white/5 border border-white/5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-colors"
                                />
                            </label>
                            <label className="block">
                                <span className="text-sm text-slate-400">Email</span>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="you@example.com"
                                    className="mt-1.5 w-full p-3 rounded-xl bg-white/5 border border-white/5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-colors"
                                />
                            </label>
                        </div>
                        <label className="block mt-4">
                            <span className="text-sm text-slate-400">Subject</span>
                            <input
                                name="subject"
                                required
                                placeholder="Project inquiry"
                                className="mt-1.5 w-full p-3 rounded-xl bg-white/5 border border-white/5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-colors"
                            />
                        </label>
                        <label className="block mt-4">
                            <span className="text-sm text-slate-400">Message</span>
                            <textarea
                                name="message"
                                required
                                placeholder="Tell me about your project..."
                                rows={5}
                                className="mt-1.5 w-full p-3 rounded-xl bg-white/5 border border-white/5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-colors resize-none"
                            />
                        </label>
                        <button
                            type="submit"
                            className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-medium text-sm hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-0.5"
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M11.42 9.49c-.21-.11-1.25-.62-1.44-.69-.19-.07-.33-.11-.47.11s-.54.69-.66.83c-.12.14-.24.16-.45.05A5.85 5.85 0 016.68 8.1c-.37-.47-.62-1.04-.62-1.04-.12-.22-.01-.33.1-.44.1-.1.21-.24.31-.36.1-.12.14-.21.21-.36.07-.14.03-.27-.02-.38-.05-.11-.47-1.12-.64-1.53-.16-.4-.33-.35-.47-.35-.13 0-.28 0-.42 0-.15 0-.38.05-.58.28-.2.22-.76.74-.76 1.8 0 1.07.78 2.1 .89 2.25.11.15 1.54 2.34 3.73 3.3.52.22.92.36 1.24.46.52.16.99.14 1.37.08.43-.07 1.25-.51 1.43-1 .18-.5.18-.92.13-1.01-.05-.09-.19-.14-.4-.25z" />
                                <path d="M8 0a8 8 0 00-6.79 12.24L.24 15.76l3.6-1.14A8 8 0 108 0zm0 14.63a6.6 6.6 0 01-3.37-.92l-.24-.14-2.51.8.8-2.45-.16-.25A6.62 6.62 0 118 14.63z" />
                            </svg>
                            {submitted ? "Message Sent!" : "Send via WhatsApp"}
                        </button>
                        {submitted && (
                            <motion.p
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-3 text-sm text-emerald-400"
                            >
                                WhatsApp opened in a new tab! Thanks for reaching out.
                            </motion.p>
                        )}
                    </motion.form>

                    {/* Contact Info */}
                    <motion.aside
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        <div className="glass-card">
                            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center shrink-0">
                                        <svg width="18" height="18" viewBox="0 0 16 16" fill="#06b6d4"><path d="M0 4a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H2a2 2 0 01-2-2V4zm2 0l6 4 6-4H2zm0 1.5V12h12V5.5L8 9.5 2 5.5z" /></svg>
                                    </div>
                                    <div>
                                        <div className="text-xs uppercase tracking-wider text-slate-500">Email</div>
                                        <div className="text-sm text-slate-300 mt-0.5">tilenochieng5@gmail.com</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center shrink-0">
                                        <svg width="18" height="18" viewBox="0 0 16 16" fill="#7c3aed"><path d="M3.654 1.328a.678.678 0 00-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 004.168 6.608 17.569 17.569 0 006.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 00-.063-1.015l-2.307-1.794a.678.678 0 00-.58-.122l-2.19.547a1.745 1.745 0 01-1.657-.459L5.482 8.062a1.745 1.745 0 01-.46-1.657l.548-2.19a.678.678 0 00-.122-.58L3.654 1.328z" /></svg>
                                    </div>
                                    <div>
                                        <div className="text-xs uppercase tracking-wider text-slate-500">WhatsApp</div>
                                        <div className="text-sm text-slate-300 mt-0.5">+254 729 596966</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                                        <svg width="18" height="18" viewBox="0 0 16 16" fill="#10b981"><path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07C8.149 14.299 5.209 16 3.206 16H2.78l-.3-.456-.075-.114C1.155 13.478.5 11.135.5 8.5.5 4.08 4.08.5 8.5.5c4.42 0 8 3.58 8 8 0 2.635-.653 4.978-1.904 6.93l-.075.114-.3.456h-.426c-.674 0-1.418-.274-2.129-.814z" /></svg>
                                    </div>
                                    <div>
                                        <div className="text-xs uppercase tracking-wider text-slate-500">Location</div>
                                        <div className="text-sm text-slate-300 mt-0.5">Remote — Mombasa, Kenya</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card">
                            <h3 className="text-lg font-semibold mb-4">Follow Me</h3>
                            <div className="space-y-3">
                                <a
                                    href="https://github.com/Theetilen19"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                                >
                                    <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" className="text-slate-400 group-hover:text-white transition-colors"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
                                    <span className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors">GitHub</span>
                                </a>
                                <a
                                    href="https://linkedin.com/in/tilen-ochieng"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                                >
                                    <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" className="text-slate-400 group-hover:text-white transition-colors"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 01.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" /></svg>
                                    <span className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors">LinkedIn</span>
                                </a>
                                <a
                                    href="https://x.com/Master_Tee21"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group"
                                >
                                    <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" className="text-slate-400 group-hover:text-white transition-colors"><path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0016 3.542a6.658 6.658 0 01-1.889.518 3.301 3.301 0 001.447-1.817 6.533 6.533 0 01-2.087.793A3.286 3.286 0 007.875 6.03a9.325 9.325 0 01-6.767-3.429 3.289 3.289 0 001.018 4.382A3.323 3.323 0 01.64 6.575v.045a3.288 3.288 0 002.632 3.218 3.203 3.203 0 01-.865.115 3.23 3.23 0 01-.614-.057 3.283 3.283 0 003.067 2.277A6.588 6.588 0 01.78 13.58a6.32 6.32 0 01-.78-.045A9.344 9.344 0 005.026 15z" /></svg>
                                    <span className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors">Twitter / X</span>
                                </a>
                            </div>
                        </div>
                    </motion.aside>
                </div>
            </div>
        </div>
    );
}
