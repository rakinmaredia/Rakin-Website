import Chip from "./Chip";

interface ProjectCardProps {
  name: string;
  year: string;
  description: string;
  result: string;
  stack: string[];
  caseStudyLink?: string;
}

export default function ProjectCard({
  name,
  year,
  description,
  result,
  stack,
}: ProjectCardProps) {
  return (
    <article className="bg-surface border border-border rounded-xl p-8 transition-all duration-300 hover:border-accent focus-within:border-accent hover:-translate-y-2 hover:shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-accent-hover transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-text">{name}</h3>
        <span className="text-sm text-text-secondary bg-surface-tertiary px-3 py-1 rounded-full font-medium">{year}</span>
      </div>
      <p className="mb-3 text-base leading-relaxed text-text-secondary">{description}</p>
      <p className="mb-4 text-base text-text">
        <strong>{result}</strong>
      </p>
      <div className="flex gap-2 flex-wrap">
        {stack.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </div>
    </article>
  );
}

