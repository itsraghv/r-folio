import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-white">Raghav Chen</p>
          <p className="text-xs text-muted">Design Engineer • 2025</p>
        </div>

        <div className="flex items-center gap-8">
          <Link href="https://github.com" target="_blank" className="text-xs text-muted hover:text-white transition-colors">GitHub</Link>
          <Link href="https://linkedin.com" target="_blank" className="text-xs text-muted hover:text-white transition-colors">LinkedIn</Link>
          <Link href="https://twitter.com" target="_blank" className="text-xs text-muted hover:text-white transition-colors">Twitter</Link>
          <Link href="mailto:hello@raghav.com" className="text-xs text-muted hover:text-white transition-colors">Email</Link>
        </div>
      </div>
    </footer>
  );
}
