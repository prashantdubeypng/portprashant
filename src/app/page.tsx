import Navbar        from "@/components/Navbar";
import Hero           from "@/components/Hero";
import About          from "@/components/About";
import TechStack      from "@/components/TechStack";
import Projects       from "@/components/Projects";
import Experience     from "@/components/Experience";
import Achievements   from "@/components/Achievements";
import SystemThinking from "@/components/SystemThinking";
import Contact        from "@/components/Contact";
import Footer         from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Experience />
      <Achievements />
      <SystemThinking />
      <Contact />
      <Footer />
    </main>
  );
}
