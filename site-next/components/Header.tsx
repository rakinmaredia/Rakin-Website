import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="bg-surface/80 backdrop-blur-lg border-b border-border sticky top-0 z-50 py-4 shadow-lg transition-all duration-300">
      <div className="container mx-auto px-5 max-w-6xl">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <div className="text-lg font-semibold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
              Rakin Maredia
            </div>
            <div className="text-sm text-muted mt-0.5">
              Applied Mathematics → Data Engineering
            </div>
          </div>
          <nav className="flex gap-6 flex-wrap items-center">
            <Link
              href="#projects"
              className="text-sm text-muted hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background rounded transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-accent after:to-accent-hover after:transition-all after:duration-300 hover:after:w-full"
            >
              Projects
            </Link>
            <Link
              href="#education"
              className="text-sm text-muted hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background rounded transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-accent after:to-accent-hover after:transition-all after:duration-300 hover:after:w-full"
            >
              Education
            </Link>
            <Link
              href="#experience"
              className="text-sm text-muted hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background rounded transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-accent after:to-accent-hover after:transition-all after:duration-300 hover:after:w-full"
            >
              Experience
            </Link>
            <Link
              href="#skills"
              className="text-sm text-muted hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background rounded transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-accent after:to-accent-hover after:transition-all after:duration-300 hover:after:w-full"
            >
              Skills
            </Link>
            <Link
              href="#contact"
              className="text-sm text-muted hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background rounded transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-accent after:to-accent-hover after:transition-all after:duration-300 hover:after:w-full"
            >
              Contact
            </Link>
            <a
              href="/Rakin_Maredia_Resume.pdf"
              download
              className="bg-gradient-to-r from-accent to-accent-hover text-background px-5 py-2 rounded-lg text-sm font-semibold hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background transition-all duration-300 hover:-translate-y-0.5"
            >
              Résumé PDF
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  );
}

