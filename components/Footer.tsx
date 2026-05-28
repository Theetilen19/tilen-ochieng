"use client";
import React from "react";
import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5 relative z-10 w-full py-8 text-sm text-slate-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-20">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p>© {new Date().getFullYear()} PrimeLink Technologies. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hover:text-cyan-400 transition-colors inline-flex items-center gap-1.5"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M6 2.5l4 4H7v3H5v-3H2l4-4z" /></svg>
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
