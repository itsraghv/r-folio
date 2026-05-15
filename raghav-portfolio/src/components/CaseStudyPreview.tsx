"use client";

import React, { useState } from "react";
import { Section } from "./Section";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

const caseStudies = [
  {
    id: "mensurge-study",
    title: "Mensurge: AI Wellness Case Study",
    problem: "Professional burnout is at an all-time high, yet most wellness apps offer generic advice without understanding personal context.",
    process: "Conducted interviews with 50+ professionals, prototyped an LLM-driven recommendation engine, and designed a low-friction UI.",
    outcome: "Reduced reported stress levels by 40% in beta testing through personalized, actionable insights.",
    tech: "Next.js, OpenAI, PostgreSQL"
  }
];

export default function CaseStudyPreview() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <Section id="case-studies">
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-4">Deep Dives</h2>
        <p className="text-muted max-w-xl">A look into the problem-solving process and engineering decisions behind the work.</p>
      </div>

      <div className="space-y-4">
        {caseStudies.map((study) => (
          <div
            key={study.id}
            className="rounded-2xl border border-white/10 glass overflow-hidden transition-all duration-300 hover:border-primary/20"
          >
            <button
              onClick={() => setExpanded(expanded === study.id ? null : study.id)}
              className="w-full px-8 py-6 flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <h3 className="text-xl font-medium">{study.title}</h3>
              </div>
              {expanded === study.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>

            <AnimatePresence>
              {expanded === study.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-8 pb-8 pt-2 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-2">
                        <p className="text-xs font-bold text-primary uppercase tracking-widest">Problem</p>
                        <p className="text-sm text-muted leading-relaxed">{study.problem}</p>
                    </div>
                    <div className="space-y-2">
                        <p className="text-xs font-bold text-primary uppercase tracking-widest">Process</p>
                        <p className="text-sm text-muted leading-relaxed">{study.process}</p>
                    </div>
                    <div className="space-y-2">
                        <p className="text-xs font-bold text-primary uppercase tracking-widest">Outcome</p>
                        <p className="text-sm text-muted leading-relaxed">{study.outcome}</p>
                        <div className="pt-4">
                            <button className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors group">
                                Read full case study <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
}
