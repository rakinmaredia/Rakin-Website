const skills = [
  {
    category: "Languages",
    items: [
      "Python",
      "JavaScript",
      "TypeScript",
      "Java",
      "CSS",
      "SQL",
      "C++",
      "C#",
      "R-Studio",
    ],
  },
  {
    category: "Tools & Frameworks",
    items: [
      "TensorFlow",
      "Pandas",
      "scikit-learn",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Jupyter Notebook",
      "Git",
      "Selenium",
      "Apache Spark",
      "MongoDB",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16">
      <div className="container mx-auto px-5 max-w-6xl">
        <h2 className="text-3xl font-semibold mb-12 text-center">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skillGroup) => (
            <div key={skillGroup.category}>
              <h3 className="text-lg font-semibold mb-4 text-text">
                {skillGroup.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {skillGroup.items.map((item) => (
                  <li key={item} className="text-sm text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border hover:border-accent hover:text-accent transition-all duration-200 hover:-translate-y-0.5 skill-tag">
                    {item}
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

