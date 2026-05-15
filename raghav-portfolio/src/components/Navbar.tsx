"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Command } from "lucide-react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Projects", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["home", "projects", "about", "contact"];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[90%] max-w-2xl",
        scrolled ? "top-4" : "top-8"
      )}
    >
      <div className="glass rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
        <Link href="#home" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="font-bold text-black text-xs">R</span>
          </div>
          <span className="font-medium text-sm hidden sm:block">Raghav</span>
        </Link>

        <div className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "relative px-4 py-2 text-sm transition-colors rounded-full",
                activeSection === item.href.slice(1)
                  ? "text-white"
                  : "text-muted hover:text-white"
              )}
            >
              {activeSection === item.href.slice(1) && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
              {item.name}
            </Link>
          ))}
        </div>

        <button
          className="p-2 hover:bg-white/10 rounded-full transition-colors text-muted hover:text-white"
          onClick={() => window.dispatchEvent(new CustomEvent('open-command-menu'))}
        >
          <Command size={18} />
        </button>
      </div>
    </nav>
  );
}
