import { skills } from "../Data/UserData";
import {
  Briefcase,
  Database,
  Handshake,
  Lightbulb,
  Link,
  Server,
  Wrench,
} from "lucide-react";

function Skills({ activeSection }) {
  return (
    activeSection === "skills" && (
      <div className="animate-fadeIn">
        <h2 className="text-4xl font-extrabold text-white mb-6 border-b-2 border-red-600 pb-2">
          Work Skills
        </h2>
        <div className="space-y-8">
          {/* Front End Skills */}
          <div className="bg-gray-900/60 p-6 rounded-lg shadow-md border border-gray-700 backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Briefcase size={24} className="mr-2 text-red-500" /> Front End
              Developer
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {skills.frontend.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-gray-700/50 p-3 rounded-md shadow-sm text-gray-200 text-base font-medium transition-all duration-300 transform hover:scale-105"
                >
                  {skill.icon} {skill.name}
                </div>
              ))}
            </div>
          </div>

          {/* Back End Skills */}
          <div className="bg-gray-900/60 p-6 rounded-lg shadow-md border border-gray-700 backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Database size={24} className="mr-2 text-red-500" /> Back End
              Developer
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {skills.backend.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-gray-700/50 p-3 rounded-md shadow-sm text-gray-200 text-base font-medium transition-all duration-300 transform hover:scale-105"
                >
                  {skill.icon} {skill.name}
                </div>
              ))}
            </div>
          </div>

          {/* Tools */}
          {skills.tools && skills.tools.length > 0 && (
            <div className="bg-gray-900/60 p-6 rounded-lg shadow-md border border-gray-700 backdrop-blur-md">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Wrench size={24} className="mr-2 text-red-500" /> Tools
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {skills.tools.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-gray-700/50 p-3 rounded-md shadow-sm text-gray-200 text-base font-medium transition-all duration-300 transform hover:scale-105"
                  >
                    {skill.icon} {skill.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CMS Integration */}
          {skills.cmsIntegration && skills.cmsIntegration.length > 0 && (
            <div className="bg-gray-900/60 p-6 rounded-lg shadow-md border border-gray-700 backdrop-blur-md">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Server size={24} className="mr-2 text-red-500" /> CMS
                Integration
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {skills.cmsIntegration.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-gray-700/50 p-3 rounded-md shadow-sm text-gray-200 text-base font-medium transition-all duration-300 transform hover:scale-105"
                  >
                    {skill.icon} {skill.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Best Practices */}
          {skills.bestPractices && skills.bestPractices.length > 0 && (
            <div className="bg-gray-900/60 p-6 rounded-lg shadow-md border border-gray-700 backdrop-blur-md">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Lightbulb size={24} className="mr-2 text-red-500" /> Best
                Practices
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {skills.bestPractices.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-gray-700/50 p-3 rounded-md shadow-sm text-gray-200 text-base font-medium transition-all duration-300 transform hover:scale-105"
                  >
                    {skill.icon} {skill.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Soft Skills */}
          {skills.softSkills && skills.softSkills.length > 0 && (
            <div className="bg-gray-900/60 p-6 rounded-lg shadow-md border border-gray-700 backdrop-blur-md">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Handshake size={24} className="mr-2 text-red-500" /> Soft
                Skills
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {skills.softSkills.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-gray-700/50 p-3 rounded-md shadow-sm text-gray-200 text-base font-medium transition-all duration-300 transform hover:scale-105"
                  >
                    {skill.icon} {skill.name}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    )
  );
}

export default Skills;
