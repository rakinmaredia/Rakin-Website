import Image from "next/image";
import Chip from "./Chip";

export default function Hero() {
  return (
    <section className="py-32 text-center relative">
      <div className="container mx-auto px-5 max-w-6xl">
        <div className="mb-8 animate-fade-in-up">
          <div className="relative w-40 h-40 md:w-48 md:h-48 mx-auto overflow-hidden">
            <Image
              src="/profile-photo.jpg"
              alt="Rakin Maredia"
              width={192}
              height={192}
              className="rounded-full border-4 border-accent object-cover hero-profile-image transition-all duration-300 w-full h-full"
              priority
              unoptimized
            />
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up relative inline-block z-10 hero-title-glow" style={{ animationDelay: "0.2s" }}>
          Hi, I&apos;m Rakin
        </h1>
        <p className="text-lg md:text-xl text-text-secondary mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          I&apos;m an Applied Mathematics student with a Statistics minor at Texas A&M University. I specialize in data engineering and machine learning, building systems that transform complex data into actionable insights.
        </p>
        <div className="flex gap-3 justify-center flex-wrap mb-10 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <Chip>Python</Chip>
          <Chip>SQL</Chip>
          <Chip>JavaScript</Chip>
          <Chip>TensorFlow</Chip>
          <Chip>Pandas</Chip>
        </div>
        <div className="flex gap-4 justify-center flex-wrap mb-10 animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
          <a
            href="/Rakin_Maredia_Resume.pdf"
            download
            className="bg-gradient-to-r from-accent to-accent-hover text-background px-8 py-4 rounded-lg font-semibold hover:shadow-glow-lg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background transition-all duration-300 hover:-translate-y-1 text-base"
          >
            View Résumé PDF
          </a>
          <a
            href="https://www.linkedin.com/in/rakin-maredia-71a520289"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent text-accent px-8 py-4 rounded-lg font-semibold border-2 border-accent hover:bg-accent-light focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background transition-all duration-300 hover:-translate-y-1 hover:shadow-glow text-base inline-flex items-center gap-2"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
            LinkedIn
          </a>
          <a
            href="https://github.com/rakinmaredia"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent text-accent px-8 py-4 rounded-lg font-semibold border-2 border-accent hover:bg-accent-light focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background transition-all duration-300 hover:-translate-y-1 hover:shadow-glow text-base inline-flex items-center gap-2"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S17.73 2.1 15 2.1a5.07 5.07 0 0 0-4.91 1.67A5.44 5.44 0 0 0 8 4.77c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 15 18.13V22"></path>
            </svg>
            GitHub
          </a>
        </div>
        <div className="flex gap-8 justify-center flex-wrap text-sm text-text-secondary animate-fade-in-up" style={{ animationDelay: "1s" }}>
          <span>San Antonio, TX</span>
          <span>Graduation: May 2027</span>
          <span>rakinmaredia@gmail.com</span>
          <span>(210) 996-1565</span>
        </div>
      </div>
    </section>
  );
}

