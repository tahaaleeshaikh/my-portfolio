import { Hero } from '../sections/Hero';
import { TechMarquee } from '../components/TechMarquee';
import { About } from '../sections/About';
import { Skills } from '../sections/Skills';
import { Experience } from '../sections/Experience';
import { Projects } from '../sections/Projects';
import { Contact } from '../sections/Contact';

export const Home = () => {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <TechMarquee />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
};

export default Home;
