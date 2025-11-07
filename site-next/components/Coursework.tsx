const coursework = [
  "Calculus 3",
  "Linear Algebra",
  "Statistics 1",
  "Differential Equations",
  "Program Design and Concepts",
  "Data Structures and Algorithms",
  "Intro to Mathematical Probability",
];

export default function Coursework() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-5 max-w-6xl">
        <h2 className="text-3xl font-semibold mb-6 text-center">Relevant Coursework</h2>
        <ul className="flex flex-wrap gap-3">
          {coursework.map((course) => (
            <li
              key={course}
              className="bg-surface border border-border px-5 py-2.5 rounded-full text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:shadow-glow cursor-default"
            >
              {course}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

