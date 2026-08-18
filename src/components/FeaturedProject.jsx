// components/FeaturedProject.jsx
import { FaGithubSquare } from "react-icons/fa";
import { TbWorldWww } from "react-icons/tb";
import starpathImg from "../assets/starpath.png"; // ⬅️ change to your filename

const FeaturedProject = ({ project }) => {
  if (!project) return null;
  const { emoji, title, text, details, url, github } = project;

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 via-white to-teal-50" id="featured">
      <div className="align-element">
        {/* header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-emerald-600 text-white text-sm font-bold px-6 py-2 rounded-full uppercase tracking-wider shadow-lg">
            ⭐ My Proudest Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-slate-800">
            The StarPath
          </h2>
          <p className="text-lg text-slate-600 mt-2">AI‑powered adaptive study platform</p>
        </div>

        {/* main card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-emerald-200/60 hover:shadow-emerald-200/30 transition-shadow duration-500">
          <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
            {/* left column – image instead of emoji */}
            <div className="flex flex-col justify-center items-center">
              <img
                src={starpathImg}
                alt="StarPath logo"
                className="max-h-56 w-auto object-contain rounded-2xl shadow-lg"
              />
              <h3 className="text-3xl font-bold text-slate-800 mt-6">{title}</h3>
              <p className="text-slate-700 mt-2 text-lg text-center">{text}</p>
              <div className="mt-4 flex gap-4">
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-emerald-600 hover:text-emerald-800 font-medium"
                >
                  <TbWorldWww className="h-6 w-6" /> Visit Site
                </a>
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-slate-600 hover:text-black font-medium"
                >

                </a>
              </div>
            </div>

            {/* right column – unchanged */}
            <div>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                {details.description}
              </p>
              <div className="mt-4">
                <h4 className="font-semibold text-emerald-600">Tech Stack</h4>
                <div className="flex flex-wrap gap-2 mt-1">
                  {details.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              {/* traction stats */}
              <div className="mt-4 grid grid-cols-3 gap-2 bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                <div className="text-center">
                  <span className="block text-2xl font-bold text-emerald-700">28</span>
                  <span className="text-xs text-slate-600">Signups</span>
                </div>
                <div className="text-center">
                  <span className="block text-2xl font-bold text-emerald-700">252</span>
                  <span className="text-xs text-slate-600">Decks</span>
                </div>
                <div className="text-center">
                  <span className="block text-2xl font-bold text-emerald-700">10,375</span>
                  <span className="text-xs text-slate-600">Questions</span>
                </div>
              </div>
            </div>
          </div>

          {/* features – bottom row */}
          <div className="px-8 pb-8 md:px-12 md:pb-12">
            <h4 className="font-semibold text-emerald-600">Key Features</h4>
            <ul className="list-disc list-inside text-slate-600 space-y-1 mt-1 grid md:grid-cols-2 gap-x-6">
              {details.features.slice(0, 4).map((feature, i) => (
                <li key={i} className="text-sm">{feature}</li>
              ))}
            </ul>
            {details.features.length > 4 && (
              <p className="text-sm text-slate-500 mt-2">+ {details.features.length - 4} more features</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProject;
