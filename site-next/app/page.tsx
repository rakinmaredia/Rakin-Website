import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Education from "@/components/Education";
import CurrentlyLearning from "@/components/CurrentlyLearning";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Coursework from "@/components/Coursework";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <Highlights />
        <Education />
        <CurrentlyLearning />
        <Projects />
        <Experience />
        <Skills />
        <Coursework />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

