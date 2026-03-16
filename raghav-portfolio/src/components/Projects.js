export default function Projects() {
  const projects = [
    {
      id: 1,
      color: "bg-[#f4d4b1]", // light orange
      title: "The future of AI & hardware",
      subtitle: "OpenAI x Hardware • Concept 2025",
    },
    {
      id: 2,
      color: "bg-[#e8e4fb]", // light purple
      title: "Novel consumer AI experiences",
      subtitle: "Amazon Alexa+ • Contract 2025",
    },
    {
      id: 3,
      color: "bg-[#f0f0f0]", // placeholder gray
      title: "Mobile-first for Figma",
      subtitle: "Figma • Concept 2025",
    },
    {
      id: 4,
      color: "bg-[#e0eff8]", // placeholder blue
      title: "Patent-pending AI",
      subtitle: "Royal Bank of Canada • Handed off 2024",
    },
  ];

  return (
    <section className="px-8 max-w-[1400px] mx-auto pb-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-16">
        {projects.map((project) => (
          <div key={project.id} className="group cursor-pointer">
            <div
              className={`w-full aspect-[4/3] rounded-sm mb-4 transition-transform duration-300 group-hover:scale-[1.01] ${project.color}`}
            ></div>
            <h3 className="text-xl font-medium text-gray-900">{project.title}</h3>
            <p className="text-gray-500 mt-1">{project.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
