import aboutSvg from '../assets/about.svg';
import SectionTitle from './SectionTitle';

// About: two-column layout (image + text); id="about" for nav anchor
const About = () => {
  return (
    <section className='bg-white py-20' id='about'>
      <div className='align-element grid md:grid-cols-2 items-center gap-16'>
        <img src={aboutSvg} className='w-full h-64' />
        <article>
          <SectionTitle text='About Me' />
          <p className='text-slate-600 mt-8 leading-loose'>
            I am a technologist and soon-to-be startup founder, preparing for an exciting launch on April 7th. My technical foundation is deeply rooted in the Java ecosystem, with extensive experience leveraging the Spring framework to build robust, scalable applications. Beyond my professional endeavors and passion for emerging technologies, I am an avid Star Wars enthusiast and a continuous learner who thrives on tackling complex engineering challenges.
          </p>
        </article>
      </div>
    </section>
  );
};
export default About;
