const experience = [
  {
    role: "Database Engineer Intern",
    company: "FuelPort",
    dates: "May 2025 - August 2025",
    bullets: [
      "Engineered and optimized a relational database system to manage 10,000+ customer transactions and inventory records, improving query speed by 25% and enabling faster decision-making.",
      "Developed automated SQL reports for daily sales, fuel levels, and inventory tracking, which reduced manual reporting time by 8 hours per week and eliminated recurring data entry errors.",
      "Streamlined POS data integration into Modisoft by designing validation checks and cleaning procedures, increasing the accuracy of financial reporting by 15% across weekly and monthly summaries.",
    ],
  },
  {
    role: "Data Entry and Analysis",
    company: "Rodeo Travel Center",
    dates: "May 2024 - August 2024",
    bullets: [
      "Performed detailed data entry and analysis using Modisoft, ensuring accurate tracking of inventory, sales trends, and customer transactions.",
      "Streamlined data management processes to enhance operational efficiency, reducing time required for daily reporting by 12%.",
      "Collaborated with management to implement data-driven insights, contributing to a 17% increase in quarterly revenue.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16">
      <div className="container mx-auto px-5 max-w-6xl">
        <h2 className="text-3xl font-semibold mb-4 text-center">Experience</h2>
        <p className="text-center text-text-secondary mb-12 max-w-2xl mx-auto">
          Professional experience applying data engineering and analysis skills in real-world environments.
        </p>
        <div className="space-y-6">
          {experience.map((exp, idx) => (
            <div
              key={idx}
              className="bg-surface border border-border rounded-xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-x-1 group relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-accent-hover transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300"></div>
              <div className="flex justify-between items-start flex-wrap gap-2 mb-6">
                <div>
                  <div className="font-semibold text-text text-lg">{exp.role}</div>
                  <div className="text-accent font-medium mt-1">{exp.company}</div>
                </div>
                <div className="text-sm text-text-secondary bg-surface-tertiary px-3 py-1 rounded-full">{exp.dates}</div>
              </div>
              <ul className="list-none space-y-3">
                {exp.bullets.map((bullet, bulletIdx) => (
                  <li
                    key={bulletIdx}
                    className="pl-6 relative text-text-secondary hover:text-text transition-colors before:content-['▸'] before:absolute before:left-0 before:text-accent before:font-bold before:text-lg"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

