import { ExternalLink } from "lucide-react";
import { projects } from "../Data/UserData";

function Projects({ activeSection }) {
  return (
    activeSection === "professional-projects" && (
      <div className="animate-fadeIn">
        <h2 className="text-4xl font-extrabold text-white mb-6 border-b-2 border-red-600 pb-2">
          Professional Projects
        </h2>
        <div className="grid grid-cols-1 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900/60 rounded-lg shadow-md overflow-hidden border border-gray-700 hover:shadow-red-500/30 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] backdrop-blur-md"
            >
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3 flex-shrink-0">
                  <img
                    src={project.image}
                    alt={`Project: ${project.title}`}
                    className="w-full h-48 md:h-full object-contain bg-[#ffffff9c] p-4 object-center"
                  />
                </div>
                <div className="p-5 md:w-2/3">
                  <div className="flex justify-between items-center text-red-500 mb-2">
                    <h3 className="text-xl font-bold text-white flex-grow">
                      {project.title}
                    </h3>
                    {project.livePreview && (
                      <a
                        href={project.livePreview}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-red-500 hover:text-red-400 flex items-center gap-1 text-sm font-medium ml-4 transition-all duration-300"
                      >
                        Live <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-gray-400 mb-3">
                    <span className="font-semibold">Tech Used:</span>{" "}
                    {project.techUsed}
                  </p>
                  <p className="text-gray-300 text-base leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  );
}

export default Projects;
