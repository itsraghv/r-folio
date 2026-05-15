"use client";

import React from "react";
import { Section } from "./Section";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Section id="about" className="relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-8">Engineering a more intelligent world, one interface at a time.</h2>
          <div className="space-y-6 text-muted leading-relaxed">
            <p>
              I sit at the intersection of design and engineering. My work focuses on building AI-driven systems that are not just powerful, but intuitive and delightful to use. I believe the best products come from a deep understanding of both technical constraints and human behavior.
            </p>
            <p>
              With a background spanning frontend engineering, UI/UX design, and product thinking, I specialize in taking complex AI models and translating them into fluid, interactive experiences. Whether it&apos;s a wellness app powered by LLMs or a robotics interface, I prioritize craft, performance, and accessibility.
            </p>
            <p>
              My mindset is one of a builder. I don&apos;t just design static mockups; I prototype with code, experiment with interaction models, and iterate until the experience feels invisible.
            </p>
          </div>

          <div className="mt-10 flex gap-12">
             <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">4+</span>
                <span className="text-xs text-muted uppercase tracking-wider">Years Experience</span>
             </div>
             <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">12+</span>
                <span className="text-xs text-muted uppercase tracking-wider">Projects Shipped</span>
             </div>
             <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">20+</span>
                <span className="text-xs text-muted uppercase tracking-wider">Tech Stacks</span>
             </div>
          </div>
        </div>

        <div className="relative aspect-square lg:aspect-auto lg:h-[500px] w-full rounded-2xl overflow-hidden border border-white/10 glass p-8 flex items-center justify-center">
            {/* Abstract Visual Representation */}
            <div className="relative w-full h-full flex items-center justify-center">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border border-primary/20 rounded-full"
                />
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-10 border border-white/10 rounded-full"
                />
                <motion.div
                    animate={{ rotate: 180 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-20 border border-primary/40 rounded-full flex items-center justify-center"
                >
                    <div className="w-4 h-4 bg-primary rounded-full glow" />
                </motion.div>
                <div className="z-10 text-center">
                    <p className="text-xs font-mono text-primary mb-2">HYBRID MINDSET</p>
                    <h3 className="text-2xl font-bold">Design + Engineering</h3>
                </div>
            </div>
        </div>
      </div>
    </Section>
  );
}
