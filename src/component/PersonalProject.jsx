import { ExternalLink, Github } from "lucide-react";
import { ownProjects } from "../Data/UserData";

function PersonalProject({ activeSection }) {
  return (
    activeSection === "personal-project" && (
      <div className="animate-fadeIn">
        <h2 className="text-4xl font-extrabold text-white mb-6 border-b-2 border-red-600 pb-2">
          Personal Projects
        </h2>
        <div className="grid grid-cols-1 gap-6">
          {ownProjects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900/60 p-6 rounded-lg shadow-md border border-gray-700 hover:shadow-red-500/30 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] backdrop-blur-md"
            >
              <div className="flex items-center text-red-500 mb-2">
                {project.image}
                <h3 className="text-xl font-bold text-white ml-3">
                  {project.title}
                </h3>
              </div>
              <p className="text-gray-300 text-base leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-3">
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-red-600 text-white rounded-full text-sm font-semibold hover:bg-red-700 transition duration-300 flex items-center gap-2 transform hover:scale-105"
                  >
                    Live Demo <ExternalLink size={16} />
                  </a>
                )}
                {project.sourceCode && (
                  <a
                    href={project.sourceCode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gray-700 text-gray-200 rounded-full text-sm font-semibold hover:bg-gray-600 transition duration-300 flex items-center gap-2 transform hover:scale-105"
                  >
                    Source Code <Github size={16} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  );
}

export default PersonalProject;
