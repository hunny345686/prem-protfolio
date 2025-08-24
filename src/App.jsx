import { useState } from "react";
import Starfield from "./features/Starfield";
import Navigation from "./component/Navigation";
import Profile from "./component/Profile";
import Experience from "./component/Experience";
import Projects from "./component/Projects";
import Certifications from "./component/Certifications";
import Skills from "./component/Skills";
import Education from "./component/Education";
import PersonalProject from "./component/PersonalProject";

const App = () => {
  const [activeSection, setActiveSection] = useState("profile");
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-950 to-black font-sans text-gray-200 p-4 sm:p-8 flex flex-col items-center justify-center relative">
      <Starfield />
      <div className="max-w-5xl shadow-xl rounded-xl flex flex-col lg:flex-row overflow-hidden border border-gray-700">
        <Navigation
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />
        <div className="relative z-10 bg-gray-900/80 shadow-xl flex flex-col lg:flex-row backdrop-blur-md h-[800px]">
          <div className="p-6 rounded-b-xl lg:rounded-r-xl lg:rounded-bl-none overflow-y-auto backdrop-blur-md">
            <Profile activeSection={activeSection} />
            <Experience activeSection={activeSection} />
            <Projects activeSection={activeSection} />
            <PersonalProject activeSection={activeSection} />
            <Certifications activeSection={activeSection} />
            <Skills activeSection={activeSection} />
            <Education activeSection={activeSection} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
