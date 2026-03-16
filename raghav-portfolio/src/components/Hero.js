export default function Hero() {
  const experiences = [
    { year: "2025", company: "Bloomberg", role: "Software Engineering Intern" },
    { year: "2025", company: "1Password", role: "Product Design Intern" },
    { year: "2024", company: "Royal Bank of Canada", role: "Software Engineering Intern" },
    { year: "2023", company: "Onova", role: "Product Design + Engineering Intern" },
  ];

  return (
    <section className="flex flex-col md:flex-row justify-between items-start mt-32 mb-20 px-8 max-w-[1400px] mx-auto gap-12">
      <div className="max-w-2xl">
        <h1 className="font-serif text-6xl text-gray-800 leading-[1.15] tracking-tight">
          I'm Raghav, a product<br />
          designer who <span className="italic">engineers.</span>
        </h1>
      </div>

      <div className="flex flex-col gap-3 text-sm pt-4 md:pt-0 w-full max-w-md">
        {experiences.map((exp, index) => (
          <div key={index} className="flex justify-between items-center py-1">
            <span className="text-gray-400 font-mono w-16">{exp.year}</span>
            <span className="text-gray-800 font-medium flex-1">{exp.company}</span>
            <span className="text-gray-400 w-56 text-right">{exp.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
