"use client";

import React, { useEffect, useState } from "react";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Home,
  Briefcase,
  User,
  Mail,
  Github,
  Twitter,
  FileText
} from "lucide-react";
import { useRouter } from "next/navigation";

export const CommandMenu = () => {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    const handleOpenCommandMenu = () => setOpen(true);

    document.addEventListener("keydown", down);
    window.addEventListener('open-command-menu', handleOpenCommandMenu);

    return () => {
      document.removeEventListener("keydown", down);
      window.removeEventListener('open-command-menu', handleOpenCommandMenu);
    };
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <AnimatePresence>
      {open && (
        <Command.Dialog
          open={open}
          onOpenChange={setOpen}
          label="Global Command Menu"
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-[640px] overflow-hidden rounded-2xl border border-white/10 bg-black/80 backdrop-blur-xl shadow-2xl"
          >
            <div className="flex items-center border-b border-white/10 px-4">
              <Search className="mr-3 text-muted" size={18} />
              <Command.Input
                placeholder="Type a command or search..."
                className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </div>

            <Command.List className="max-h-[300px] overflow-y-auto p-2 scrollbar-hide">
              <Command.Empty className="px-4 py-8 text-center text-sm text-muted">
                No results found.
              </Command.Empty>

              <Command.Group heading="Navigation" className="px-2 py-3 text-xs font-medium text-muted uppercase tracking-wider">
                <Item onSelect={() => runCommand(() => window.location.hash = "home")}>
                  <Home className="mr-3" size={16} />
                  <span>Home</span>
                  <kbd className="ml-auto text-[10px] bg-white/5 px-1.5 py-0.5 rounded border border-white/10">H</kbd>
                </Item>
                <Item onSelect={() => runCommand(() => window.location.hash = "projects")}>
                  <Briefcase className="mr-3" size={16} />
                  <span>Projects</span>
                  <kbd className="ml-auto text-[10px] bg-white/5 px-1.5 py-0.5 rounded border border-white/10">P</kbd>
                </Item>
                <Item onSelect={() => runCommand(() => window.location.hash = "about")}>
                  <User className="mr-3" size={16} />
                  <span>About</span>
                  <kbd className="ml-auto text-[10px] bg-white/5 px-1.5 py-0.5 rounded border border-white/10">A</kbd>
                </Item>
              </Command.Group>

              <Command.Group heading="Socials" className="px-2 py-3 text-xs font-medium text-muted uppercase tracking-wider border-t border-white/5 mt-2">
                <Item onSelect={() => runCommand(() => window.open("https://github.com", "_blank"))}>
                  <Github className="mr-3" size={16} />
                  <span>GitHub</span>
                </Item>
                <Item onSelect={() => runCommand(() => window.open("https://twitter.com", "_blank"))}>
                  <Twitter className="mr-3" size={16} />
                  <span>Twitter</span>
                </Item>
              </Command.Group>

              <Command.Group heading="Actions" className="px-2 py-3 text-xs font-medium text-muted uppercase tracking-wider border-t border-white/5 mt-2">
                <Item onSelect={() => runCommand(() => window.location.hash = "contact")}>
                  <Mail className="mr-3" size={16} />
                  <span>Send Message</span>
                </Item>
                <Item onSelect={() => runCommand(() => console.log("Resume"))}>
                  <FileText className="mr-3" size={16} />
                  <span>Download Resume</span>
                </Item>
              </Command.Group>
            </Command.List>

            <div className="flex items-center gap-4 border-t border-white/10 bg-white/5 px-4 py-3 text-[10px] text-muted">
              <span className="flex items-center gap-1"><kbd className="bg-white/5 px-1.5 py-0.5 rounded border border-white/10">↑↓</kbd> Navigate</span>
              <span className="flex items-center gap-1"><kbd className="bg-white/5 px-1.5 py-0.5 rounded border border-white/10">Enter</kbd> Select</span>
              <span className="flex items-center gap-1"><kbd className="bg-white/5 px-1.5 py-0.5 rounded border border-white/10">Esc</kbd> Close</span>
            </div>
          </motion.div>
          <div className="fixed inset-0 -z-10 bg-black/40" onClick={() => setOpen(false)} />
        </Command.Dialog>
      )}
    </AnimatePresence>
  );
};

const Item = ({ children, onSelect }: { children: React.ReactNode, onSelect: () => void }) => (
  <Command.Item
    onSelect={onSelect}
    className="flex cursor-pointer items-center rounded-lg px-3 py-3 text-sm text-muted outline-none data-[selected=true]:bg-white/10 data-[selected=true]:text-white transition-colors"
  >
    {children}
  </Command.Item>
);
