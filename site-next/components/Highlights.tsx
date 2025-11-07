export default function Highlights() {
  return (
    <section className="bg-surface py-20 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-30"></div>
      <div className="container mx-auto px-5 max-w-6xl">
        <h2 className="text-3xl font-semibold mb-12 text-center">Recent Highlights</h2>
        <ul className="list-none max-w-3xl mx-auto space-y-6">
          <li className="py-5 border-b border-border text-base leading-relaxed text-text-secondary hover:text-text transition-all duration-300 hover:translate-x-2 relative pl-8 before:content-['▸'] before:absolute before:left-0 before:text-accent before:font-bold">
            Engineered and optimized a relational database system at FuelPort
            managing 10,000+ customer transactions,{" "}
            <span className="text-accent font-semibold bg-accent-light px-2 py-0.5 rounded">
              improving query speed by 25%.
            </span>
          </li>
          <li className="py-5 border-b border-border text-base leading-relaxed text-text-secondary hover:text-text transition-all duration-300 hover:translate-x-2 relative pl-8 before:content-['▸'] before:absolute before:left-0 before:text-accent before:font-bold">
            Developed automated SQL reports that{" "}
            <span className="text-accent font-semibold bg-accent-light px-2 py-0.5 rounded">
              reduced manual reporting time by 8 hours per week
            </span>{" "}
            and eliminated data entry errors.
          </li>
          <li className="py-5 text-base leading-relaxed text-text-secondary hover:text-text transition-all duration-300 hover:translate-x-2 relative pl-8 before:content-['▸'] before:absolute before:left-0 before:text-accent before:font-bold">
            Built an automated trading bot analyzing 1M+ historical data points,
            achieving{" "}
            <span className="text-accent font-semibold bg-accent-light px-2 py-0.5 rounded">
              63.9% win rate, 12% annualized return, and Sharpe ratio of 1.3.
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}

