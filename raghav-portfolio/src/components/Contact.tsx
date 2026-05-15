"use client";

import React from "react";
import { Section } from "./Section";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, FileText, Send } from "lucide-react";

export default function Contact() {
  return (
    <Section id="contact">
      <div className="rounded-3xl border border-white/10 glass p-8 md:p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -mr-32 -mt-32" />

        <div className="relative z-10 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let&apos;s build something intelligent.</h2>
          <p className="text-lg text-muted mb-10">
            Currently looking for new challenges at the intersection of AI and Product Design. If you&apos;re working on something exciting, I&apos;d love to hear about it.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            <a
              href="mailto:hello@raghav.com"
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 transition-all hover:bg-white/10 group"
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-bold">Email</p>
                <p className="font-medium text-sm">hello@raghav.com</p>
              </div>
            </a>
            <a
              href="https://linkedin.com"
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 transition-all hover:bg-white/10 group"
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                <Linkedin size={20} />
              </div>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-bold">LinkedIn</p>
                <p className="font-medium text-sm">linkedin.com/in/raghav</p>
              </div>
            </a>
          </div>

          <div className="flex flex-wrap gap-6">
             <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium hover:bg-primary hover:text-white transition-all active:scale-95">
                <Send size={18} />
                Send Message
             </button>
             <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-all">
                <FileText size={18} />
                Download Resume
             </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
