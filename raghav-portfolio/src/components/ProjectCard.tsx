"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  imageColor: string;
  githubUrl?: string;
  demoUrl?: string;
  index: number;
}

export const ProjectCard = ({ title, description, tags, imageColor, githubUrl, demoUrl, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col gap-4"
    >
      <div className={cn("relative aspect-video rounded-xl overflow-hidden border border-white/10 glass transition-all duration-500 group-hover:scale-[1.02] group-hover:border-primary/30", imageColor)}>
        {/* Placeholder for project image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           <div className="flex gap-4">
              {demoUrl && (
                <a href={demoUrl} className="p-2 rounded-full bg-white text-black hover:bg-primary hover:text-white transition-colors">
                  <ExternalLink size={20} />
                </a>
              )}
              {githubUrl && (
                <a href={githubUrl} className="p-2 rounded-full bg-white text-black hover:bg-primary hover:text-white transition-colors">
                  <Github size={20} />
                </a>
              )}
           </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-start">
            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{title}</h3>
            <div className="flex gap-2">
                {tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-widest font-bold text-muted border border-white/10 px-2 py-0.5 rounded-full">
                        {tag}
                    </span>
                ))}
            </div>
        </div>
        <p className="text-muted text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};
