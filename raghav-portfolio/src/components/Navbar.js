import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-6 px-8 border-b border-gray-100">
      <div className="flex items-center gap-4 text-sm font-semibold tracking-wider text-gray-800">
        <Link href="/" className="hover:text-primary transition-colors">
          RAGHAV CHEN
        </Link>
        <span className="text-gray-400 font-normal">PRODUCT DESIGNER + ENGINEER</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-gray-500">
        <Link href="/" className="text-primary">
          WORK
        </Link>
        <Link href="/fun" className="hover:text-primary transition-colors">
          FUN
        </Link>
        <Link href="/about" className="hover:text-primary transition-colors">
          ABOUT
        </Link>
        <Link href="/resume" className="hover:text-primary transition-colors">
          RESUME
        </Link>
      </div>

      <div>
        <button className="flex items-center gap-2 text-sm font-medium tracking-wide text-gray-500 hover:text-primary transition-colors">
          <Sparkles size={16} />
          RAGHAVLLM
        </button>
      </div>
    </nav>
  );
}
