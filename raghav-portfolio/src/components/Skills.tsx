"use client";

import React from "react";
import { Section } from "./Section";
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Cpu,
  Layers,
  Smartphone,
  Accessibility,
  Lightbulb,
  Workflow
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Engineering",
    icon: <Code2 className="text-primary" size={24} />,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"]
  },
  {
    title: "UI/UX Design",
    icon: <Palette className="text-primary" size={24} />,
    skills: ["Figma", "Design Systems", "Prototyping", "Visual Design", "Motion Design"]
  },
  {
    title: "AI/ML Integration",
    icon: <Cpu className="text-primary" size={24} />,
    skills: ["LLM Orchestration", "Prompt Engineering", "OpenAI API", "LangChain", "Vector DBs"]
  },
  {
    title: "Mobile & Platforms",
    icon: <Smartphone className="text-primary" size={24} />,
    skills: ["Flutter", "React Native", "Progressive Web Apps", "Responsive Design"]
  },
  {
    title: "Product Thinking",
    icon: <Lightbulb className="text-primary" size={24} />,
    skills: ["User Research", "Strategy", "MVP Definition", "Analytics", "Iterative Loops"]
  },
  {
    title: "Accessibility",
    icon: <Accessibility className="text-primary" size={24} />,
    skills: ["WCAG Compliance", "Semantic HTML", "Screen Readers", "Inclusive Design"]
  }
];

export default function Skills() {
  return (
    <Section id="skills">
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-4">Core Competencies</h2>
        <p className="text-muted max-w-xl">Bridging the gap between creative vision and technical implementation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="p-6 rounded-2xl border border-white/10 glass hover:border-primary/30 transition-colors group"
          >
            <div className="mb-4 p-3 rounded-xl bg-white/5 w-fit group-hover:scale-110 transition-transform">
              {group.icon}
            </div>
            <h3 className="text-lg font-semibold mb-4">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map(skill => (
                <span key={skill} className="text-xs px-2 py-1 rounded-md bg-white/5 text-muted-foreground border border-white/5">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
