import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { About, Education, Experience, Expertise } from "@/components/ProfileSections";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1} data-intro-content>
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Education />
        <Contact />
      </main>
    </>
  );
}
