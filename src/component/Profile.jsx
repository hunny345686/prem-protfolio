import { FileText } from "lucide-react";
import { profileData } from "../Data/UserData";

function Profile({ activeSection }) {
  return (
    activeSection === "profile" && (
      <div className="animate-fadeIn flex flex-col items-center text-center p-4">
        <img
          src={profileData.profileImage}
          alt="Prem Singh Profile"
          className="w-40 h-40 rounded-full border-4 border-red-600 shadow-lg mb-6 object-cover transform transition-transform duration-300 hover:scale-105"
        />
        <h1 className="text-4xl font-bold text-white mb-2">
          {profileData.name}
        </h1>
        <h3 className="text-xl font-light text-gray-300 mb-6">
          {profileData.title}
        </h3>
        <div className="flex gap-6 mb-8">
          {profileData.socialMedia.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              title={item.name}
              className="text-red-500 hover:text-red-400 transition-all duration-300 transform hover:scale-125"
            >
              {item.icon}
            </a>
          ))}
        </div>
        <p className="text-lg leading-relaxed text-justify text-gray-300 mb-8 max-w-prose">
          {profileData.bio}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <a
            href="https://hunny345686.github.io/resume/"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="px-8 py-2 bg-red-600 text-white rounded-full font-bold shadow-lg hover:bg-red-700 transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl flex items-center justify-center gap-2"
          >
            <FileText size={20} /> View CV
          </a>
        </div>
      </div>
    )
  );
}

export default Profile;
