import { navigationItems } from "../Data/UserData";

function Navigation({ activeSection, setActiveSection }) {
  return (
    <div
      className="p-6 bg-gray-900/80 text-white flex flex-col items-center justify-start text-center rounded-t-xl lg:rounded-l-xl lg:rounded-tr-none border-r border-gray-700 backdrop-blur-md"
      style={{ minWidth: "250px" }}
    >
      <div className="flex flex-col gap-3 w-full">
        {navigationItems.map((item) => {
          return (
            <button
              onClick={() => setActiveSection(item.subName)}
              key={item.id}
              className={`w-full text-left px-4 py-2 rounded-md font-medium flex items-center gap-3 transition-all duration-300 ease-in-out cursor-pointer ${
                activeSection === item.subName
                  ? "bg-red-600 text-white"
                  : "text-gray-300 hover:bg-gray-700/50 hover:text-white"
              }`}
            >
              {item.icon} {item.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Navigation;
