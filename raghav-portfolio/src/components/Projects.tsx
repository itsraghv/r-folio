"use client";

import React from "react";
import { Section } from "./Section";
import { ProjectCard } from "./ProjectCard";

const projects = [
  {
    title: "Mensurge",
    description: "AI-powered wellness application focused on mental health and performance optimization for modern professionals.",
    tags: ["Next.js", "AI/ML", "Framer Motion"],
    imageColor: "bg-gradient-to-br from-blue-500/20 to-purple-500/20",
    githubUrl: "#",
    demoUrl: "#",
  },
  {
    title: "EmotiBot",
    description: "An emotionally intelligent robot toy interface that responds to human expressions and voice sentiment.",
    tags: ["React Native", "Robotics", "Socket.io"],
    imageColor: "bg-gradient-to-br from-orange-500/20 to-red-500/20",
    githubUrl: "#",
    demoUrl: "#",
  },
  {
    title: "AI Wireframe Generator",
    description: "A tool that converts text descriptions into functional, high-fidelity UI wireframes using specialized LLMs.",
    tags: ["Python", "React", "Stable Diffusion"],
    imageColor: "bg-gradient-to-br from-green-500/20 to-cyan-500/20",
    githubUrl: "#",
    demoUrl: "#",
  },
  {
    title: "Accessibility AI Evaluation",
    description: "Automated system that evaluates digital products for accessibility compliance using computer vision.",
    tags: ["AI", "Accessibility", "A11y"],
    imageColor: "bg-gradient-to-br from-indigo-500/20 to-pink-500/20",
    githubUrl: "#",
    demoUrl: "#",
  },
  {
    title: "3D Engineering Visuals",
    description: "Series of interactive 3D educational videos explaining complex engineering concepts through WebGL.",
    tags: ["Three.js", "WebGL", "Education"],
    imageColor: "bg-gradient-to-br from-yellow-500/20 to-orange-500/20",
    githubUrl: "#",
    demoUrl: "#",
  },
];

export default function Projects() {
  return (
    <Section id="projects">
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-4">Featured Work</h2>
        <p className="text-muted max-w-xl">A selection of projects that explore the intersection of artificial intelligence, interactive design, and engineering.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} {...project} index={index} />
        ))}
      </div>
    </Section>
  );
}
