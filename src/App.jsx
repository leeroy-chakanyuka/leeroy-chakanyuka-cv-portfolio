// App.jsx
import About from './components/About';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import FeaturedProject from './components/FeaturedProject';
import { featuredProject } from './data';

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <About />
      <FeaturedProject project={featuredProject} />
      <Projects />
    </>
  );
};

export default App;
