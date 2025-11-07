import ProjectCard from "./ProjectCard";

const projects = [
  {
    name: "Alpaca Trading System & Backtest Framework",
    year: "August 2025",
    description:
      "Developed an automated trading system that integrates with Alpaca's API to analyze over 1M historical market data points. Built a modular architecture with separate components for data collection, signal generation, risk management, and trade execution.",
    result:
      "Results: Achieved 63.9% win rate, 12% annualized return, and Sharpe ratio of 1.3 in backtests. Implemented risk management safeguards including volatility-based position sizing and daily loss limits, reducing portfolio risk by approximately 30%. Maintained 99% system reliability through comprehensive logging and error handling.",
    stack: ["Python", "Alpaca API", "Data Pipeline"],
  },
  {
    name: "Fuel Efficiency Prediction",
    year: "June 2025",
    description:
      "Developed a machine learning model to predict vehicle fuel efficiency using a dataset of 398 cars. Focused heavily on data preprocessing and feature engineering, which proved critical to model performance.",
    result:
      "Results: Achieved an average prediction error of 2.5 MPG. This project highlighted the importance of thorough data preparation in machine learning workflows, demonstrating that data quality often outweighs model complexity.",
    stack: ["Python", "Machine Learning", "Data Processing"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-5 max-w-6xl">
        <h2 className="text-3xl font-semibold mb-4 text-center">Projects</h2>
        <p className="text-center text-text-secondary mb-12 max-w-2xl mx-auto">
          Selected projects demonstrating my work in data engineering and machine learning.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.name} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

