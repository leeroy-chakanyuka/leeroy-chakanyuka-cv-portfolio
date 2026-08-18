
import { useState } from "react";
import { FaGithubSquare } from "react-icons/fa";
import { TbWorldWww } from "react-icons/tb";

const ProjectsCard = ({
  url,
  emoji,
  bgColor,
  github,
  title,
  text,
  details,
  featured,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const cardClasses = featured
    ? "bg-white rounded-lg shadow-md hover:shadow-xl duration-300 flex flex-col border-2 border-emerald-400/50 relative transition-all hover:shadow-emerald-200/30"
    : "bg-white rounded-lg shadow-md hover:shadow-xl duration-300 flex flex-col";

  return (
    <>
      <article className={cardClasses}>
        {/* Featured badge (top-right corner) */}
        {featured && (
          <div className="absolute -top-3 -right-3 z-10">
            <span className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-emerald-600 rounded-full shadow-lg">
              ⭐ Capstone
            </span>
          </div>
        )}

        <div
          className={`w-full h-64 ${bgColor || "bg-slate-200"} rounded-t-lg cursor-pointer flex items-center justify-center text-9xl relative`}
          onClick={toggleModal}
        >
          {emoji}
          {featured && (
            <span className="absolute bottom-3 right-4 bg-emerald-600/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider uppercase">
              Featured
            </span>
          )}
        </div>

        <div className="capitalize p-8 flex-1 flex flex-col">
          <h2 className="text-xl tracking-wide font-medium">{title}</h2>
          <p className="mt-4 text-slate-700 leading-loose">{text}</p>

          {/* Traction snippet for featured project */}
          {featured && details?.traction && (
            <div className="mt-3 flex items-center gap-2 text-xs text-emerald-700 font-medium">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {details.traction}
            </div>
          )}

          <div className="mt-auto pt-4 flex justify-between items-center">
            <div className="flex gap-x-4">
              <a href={url} target="_blank" rel="noreferrer">
                <TbWorldWww className="h-8 w-8 text-slate-500 hover:text-black duration-300" />
              </a>
              <a href={github} target="_blank" rel="noreferrer">
                <FaGithubSquare className="h-8 w-8 text-slate-500 hover:text-black duration-300" />
              </a>
            </div>
            {details && (
              <button
                onClick={toggleModal}
                className="text-emerald-600 font-medium hover:text-emerald-800 duration-300"
              >
                Read More
              </button>
            )}
          </div>
        </div>
      </article>

      {/* Modal – add traction section if featured */}
      {isModalOpen && details && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
          onClick={toggleModal}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
                    <span>{emoji}</span> {title}
                    {featured && (
                      <span className="ml-2 text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        ⭐ Capstone
                      </span>
                    )}
                  </h2>
                  {featured && details.traction && (
                    <p className="text-sm text-emerald-700 mt-1 font-medium">
                      <i className="fas fa-rocket mr-1" /> {details.traction}
                    </p>
                  )}
                </div>
                <button
                  onClick={toggleModal}
                  className="text-slate-400 hover:text-slate-600 text-2xl font-bold"
                >
                  &times;
                </button>
              </div>

              <div className="space-y-6">
                <section>
                  <h3 className="text-xl font-semibold text-emerald-600 mb-2">
                    Description
                  </h3>
                  <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                    {details.description}
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-semibold text-emerald-600 mb-2">
                    Key Features
                  </h3>
                  <ul className="list-disc list-inside text-slate-600 space-y-1">
                    {details.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="text-xl font-semibold text-emerald-600 mb-2">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {details.techStack.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                {featured && details.traction && (
                  <section>
                    <h3 className="text-xl font-semibold text-emerald-600 mb-2">
                      Traction
                    </h3>
                    <div className="grid grid-cols-3 gap-3 bg-emerald-50 rounded-lg p-4 border border-emerald-100">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-emerald-700">28</div>
                        <div className="text-xs text-slate-600">Signups</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-emerald-700">252</div>
                        <div className="text-xs text-slate-600">Decks</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-emerald-700">10,375</div>
                        <div className="text-xs text-slate-600">Questions</div>
                      </div>
                    </div>
                  </section>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-3 justify-end">
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-2 bg-slate-800 text-white rounded-lg hover:bg-black duration-300"
                >
                  View GitHub
                </a>
                <button
                  onClick={toggleModal}
                  className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 duration-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectsCard;
