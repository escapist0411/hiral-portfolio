import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { About, Education, Experience, Expertise } from "@/components/ProfileSections";
import Contact from "@/components/Contact";
import CinematicIntro from "@/components/CinematicIntro";
import SectionMotion from "@/components/SectionMotion";
import { profile } from "@/data/portfolio";

// Set the initial black screen before the first paint. If hydration is interrupted,
// the timeout restores the server-rendered portfolio and real portrait.
const prepareIntro = `(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || (location.hash && location.hash !== '#home')) return;
  const page = document.documentElement;
  page.dataset.intro = 'pending';
  setTimeout(() => {
    if (page.dataset.intro === 'pending') {
      page.dataset.intro = 'complete';
      window.dispatchEvent(new Event('portfolio:intro-complete'));
    }
  }, 2200);
})();`;

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: prepareIntro }} />
      <CinematicIntro firstName={profile.name.split(" ")[0]} />
      <div data-intro-content>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          <Hero />
          <About />
          <Expertise />
          <Experience />
          <Education />
          <Contact />
        </main>
      </div>
      <SectionMotion />
    </>
  );
}
