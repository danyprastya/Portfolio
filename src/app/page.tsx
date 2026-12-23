import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <main id="main-content" className="min-h-screen w-full relative z-10">
        <Hero />
        <Projects />
        <Services />
        <Process />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
