export default function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-surface border border-border px-4 py-2 rounded-full text-sm text-text font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:shadow-glow cursor-default">
      {children}
    </span>
  );
}

