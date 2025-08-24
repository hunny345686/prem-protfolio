import { ExternalLink } from "lucide-react";
import { certifications } from "../Data/UserData";

function Certifications({ activeSection }) {
  return (
    activeSection === "certifications" && (
      <div className="animate-fadeIn">
        <h2 className="text-4xl font-extrabold text-white mb-6 border-b-2 border-red-600 pb-2">
          Licenses & Certifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-gray-900/60 p-6 rounded-lg shadow-md border border-gray-700 hover:shadow-red-500/30 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] backdrop-blur-md"
            >
              <div className="flex items-center text-red-500 mb-2">
                {cert.icon}
                <h3 className="text-xl font-bold text-white ml-3 mb-0">
                  {cert.title}
                </h3>
              </div>
              <p className="text-sm text-gray-400 mb-3">
                Source: {cert.source}
              </p>
              <p className="text-gray-300 text-base leading-relaxed mb-4">
                {cert.description}
              </p>
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-red-600 text-white rounded-full text-sm font-semibold hover:bg-red-700 transition duration-300 flex items-center justify-center gap-2 transform hover:scale-105"
              >
                View Certificate <ExternalLink size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    )
  );
}

export default Certifications;
