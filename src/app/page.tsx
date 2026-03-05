import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="bg-background text-foreground relative selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />

      <footer className="py-8 text-center text-muted-foreground text-sm border-t border-border/50 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4">
          <p className="mb-2">&copy; {new Date().getFullYear()} Seevagan. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS & Framer Motion</p>
        </div>
      </footer>
    </main>
  );
}
