import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafcfd]">
      <Navbar />
      <main>
        <Hero />
        <Projects />
      </main>
    </div>
  );
}
