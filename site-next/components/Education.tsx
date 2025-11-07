export default function Education() {
  return (
    <section id="education" className="py-16">
      <div className="container mx-auto px-5 max-w-6xl">
        <h2 className="text-3xl font-semibold mb-4 text-center">Education</h2>
        <p className="text-center text-text-secondary mb-12 max-w-2xl mx-auto">
          Academic background in applied mathematics and statistics.
        </p>
        <div className="bg-surface border border-border rounded-xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group relative overflow-hidden max-w-3xl mx-auto">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-accent-hover transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-3">
                {/* Option 1: Use image logo (recommended) - add tamu-logo.png to /public */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/tamu-logo.png" alt="Texas A&M University" className="w-12 h-12 object-contain" />
                
                {/* Option 2: Text badge (fallback) */}
                {/* <div className="w-12 h-12 bg-accent-light rounded-lg flex items-center justify-center text-accent font-bold text-xl">
                  TAMU
                </div> */}
                
                <div>
                  <h3 className="text-xl font-semibold text-text">Texas A&M University</h3>
                  <p className="text-text-secondary text-sm">College Station, TX</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="text-text">
                  <span className="font-semibold">Bachelor of Science</span> in Applied Mathematics
                </div>
                <div className="text-text-secondary">
                  Minor in Statistics
                </div>
                <div className="text-text-secondary text-sm">
                  Expected Graduation: May 2027
                </div>
              </div>
            </div>
            <div className="md:text-right">
              <div className="inline-block bg-surface-tertiary px-4 py-2 rounded-full border border-border">
                <span className="text-text-secondary text-sm">GPA: </span>
                <span className="text-accent font-semibold">3.5+</span>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-border">
            <h4 className="text-sm font-semibold text-text mb-3">Relevant Coursework</h4>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                Calculus 3
              </span>
              <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                Linear Algebra
              </span>
              <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                Statistics 1
              </span>
              <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                Differential Equations
              </span>
              <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                Data Structures & Algorithms
              </span>
              <span className="text-xs text-text-secondary bg-surface-tertiary px-3 py-1.5 rounded-full border border-border">
                Mathematical Probability
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

