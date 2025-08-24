import { Calendar } from "lucide-react";
import { education } from "../Data/UserData";

export default function Education({ activeSection }) {
  return (
    activeSection === "education" && (
      <div className="animate-fadeIn">
        <h2 className="text-4xl font-extrabold text-white mb-6 border-b-2 border-red-600 pb-2">
          Education
        </h2>
        <div className="space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-gray-900/60 p-6 rounded-lg shadow-md border border-gray-700 hover:shadow-red-500/30 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] backdrop-blur-md"
            >
              <div className="flex items-center text-red-500 mb-2">
                <Calendar size={18} className="mr-2" />
                <span className="font-semibold text-sm">{edu.year}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {edu.degree}
              </h3>
              <p className="text-gray-300 text-base leading-relaxed">
                {edu.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    )
  );
}
