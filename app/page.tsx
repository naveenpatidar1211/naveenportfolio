import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";
import { coverFor } from "@/lib/covers";

export default function Home() {
  // Resolve cover images at build time (your PNG if present, else the SVG placeholder).
  const withCovers = projects.map((p) => ({ ...p, image: coverFor(p.slug) }));

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects projects={withCovers} />
        <Process />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
