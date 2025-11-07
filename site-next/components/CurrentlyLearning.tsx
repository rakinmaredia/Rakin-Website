export default function CurrentlyLearning() {
  return (
    <section id="currently-learning" className="py-16">
      <div className="container mx-auto px-5 max-w-6xl">
        <h2 className="text-3xl font-semibold mb-4 text-center">Currently Learning</h2>
        <p className="text-center text-text-secondary mb-12 max-w-2xl mx-auto">
          Continuously expanding my skillset in data engineering and analytics.
        </p>
        <div className="bg-surface border border-border rounded-xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group relative overflow-hidden max-w-3xl mx-auto">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-accent-hover transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text mb-3">
                Data Warehousing Methods
              </h3>
              <p className="text-text-secondary text-base leading-relaxed">
                Exploring modern data warehousing architectures and methodologies, including dimensional modeling, ETL/ELT pipelines, and cloud-based data warehouse solutions. Learning to design scalable data infrastructure that supports business intelligence and analytics.
              </p>
            </div>
            <div className="pt-4 border-t border-border">
              <h4 className="text-sm font-semibold text-text mb-3">Tools & Technologies</h4>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                  Snowflake
                </span>
                <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                  dbt
                </span>
                <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                  Apache Airflow
                </span>
                <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                  AWS Redshift
                </span>
                <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                  Google BigQuery
                </span>
                <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                  Databricks
                </span>
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <h4 className="text-sm font-semibold text-text mb-3">Concepts & Methodologies</h4>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                  Dimensional Modeling
                </span>
                <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                  ETL/ELT Pipelines
                </span>
                <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                  Star & Snowflake Schemas
                </span>
                <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                  Data Lake Architecture
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

