import { Linkedin, Github, Mail, Code, Phone, Lightbulb } from "lucide-react";

import AgileThinking from "../assets/Agile Thinking.png";
import teamCollaboration from "../assets/team collaboration.png";
import LazyLoading from "../assets/Lazy Loading.png";
import Tailwind from "../assets/Tailwind.png";
import ResponsiveDesign from "../assets/Responsive Design.png";
import DesignSystems from "../assets/Design Systems.png";
import profilePic from "../assets/smallPic-Photoroom.jpg";
import Prettier from "../assets/Prettier.svg";
import React from "../assets/react.png";
import ProP from "../assets/proP.png";
import PerP from "../assets/perP.png";
import Profile from "../assets/profile.png";
import Education from "../assets/education.png";
import Certificate from "../assets/certificate.png";
import Skill from "../assets/skill.png";
import Experience from "../assets/expertise.png";
import chat from "../assets/chat.png";
import multiple from "../assets/multiple.png";
import portfolio from "../assets/portfolio.png";
import frontend from "../assets/frontend.png";
import filter from "../assets/filter.png";
import kanban from "../assets/kanban.png";
import booking from "../assets/booking.png";

export const profileData = {
  name: "Prem Singh",
  title:
    "React Front-End Developer | Cognizant | Next.js, JavaScript | AEM/Sitecore/Salesforce Integration | UI/UX Focus | 4+ YOE",
  profileImage: profilePic,
  socialMedia: [
    {
      name: "Linkedin",
      icon: <Linkedin />,
      url: "https://www.linkedin.com/in/prem-singh2/",
    },
    {
      name: "GitHub",
      icon: <Github />,
      url: "https://github.com/hunny345686",
    },
    {
      name: "Mail",
      icon: <Mail />,
      url: "mailto:hunny345686@gmail.com",
    },
    {
      name: "LeetCode",
      icon: <Code />,
      url: "https://leetcode.com/hunny345686/",
    },
    { name: "Phone", icon: <Phone />, url: "tel:9501915449" },
  ],
  bio: `Experienced and highly adaptable front-end developer with 4.8+ years of proven success in building scalable, high-performance web applications. Proficient in modern JavaScript frameworks like React, with hands-on expertise in responsive UI design, performance optimization, accessibility (WCAG), and cross-platform compatibility. Known for delivering pixel-perfect implementations and collaborating with designers and back-end teams to deliver elegant, maintainable solutions. Strong experience integrating with platforms like AEM, Salesforce, and Sitecore. Passionate about clean code, continuous learning, and solving complex UI/UX challenges.`,

  cvUrl: "./Img/PremSinghUpdated.pdf",
};

export const experiences = [
  {
    year: "Jan 2022 - June 2025",
    title: "Front End Developer- Cognizant",
    description: [
      "Spearheaded front-end development for enterprise-grade apps in banking, healthcare, and public sectors.",
      "Built and integrated responsive, accessible UI components using React, HTML, CSS, and JavaScript.",
      "Integrated seamlessly with CMS platforms like AEM, Salesforce, and Sitecore to fetch and present dynamic data.",
      "Ensured cross-browser and device compatibility through rigorous testing and optimizations.",
      "Collaborated with multidisciplinary teams including designers, QA, and backend engineers in Agile environments.",
    ],
  },
  {
    year: "Jan 2021 - Sep 2021",
    title: "Front-End Developer- Oodles Technologies",
    description: [
      "Developed interactive web interfaces using React, HTML5, CSS3, and JavaScript.",
      "Focused on UI performance and accessibility, optimizing for different devices and screen sizes.",
      "Connected front-end components with RESTful APIs to build end-to-end features.",
      "Maintained code quality using Git for version control and participated in peer reviews.",
    ],
  },
  {
    year: "Feb 2020 - Sep 2020",
    title: "PHP Developer (Trainee)- Kindle bit Global Pvt. Ltd.",
    description: [
      "Assisted in front-end development and debugging of dynamic websites using HTML, CSS, JavaScript, and PHP.",
      "Tested user interfaces across multiple browsers and devices for consistency and usability.",
    ],
  },
  {
    year: "Apr 2019 - Jan 2020",
    title: "Management Information System Executive - Nike Global Pvt. LTD.",
    description: [
      "Managing data storage, retrieval, and analysis to support business operations.",
    ],
  },
  {
    year: "Aug 2016 - Mar 2019",
    title: "Customer Executive - Tech Mahindra",
    description: [
      "Handling customer complaints and resolving issues in a timely and effective manner",
    ],
  },
];

export const certifications = [
  {
    title: "Advanced React",
    icon: <img src={React} alt="React" className="w-6 h-6 filter" />,
    description:
      "Advanced React learning focused on hooks, context API, performance optimization, state management, and testing for robust applications.",
    url: "https://www.coursera.org/account/accomplishments/certificate/6Z8HX4WJCKD6",
    source: "Coursera",
  },
  {
    title: "Frontend Developer (React)",
    icon: <img src={React} alt="React" className="w-6 h-6 filter" />,
    description:
      "Experienced Frontend Developer (React) specializing in modern UI/UX design, state management, performance optimization, and responsive applications.",
    url: "https://www.hackerrank.com/certificates/fa15b0b64471",
    source: "HackerRank",
  },
  {
    title: "Front-End Apps with React",
    icon: <img src={React} alt="React" className="w-6 h-6 filter" />,
    description:
      "Creating dynamic, responsive front-end apps with React, emphasizing state management, hooks, performance optimization, and modern UI/UX design.",
    url: "https://www.coursera.org/account/accomplishments/verify/FBA9CF57EPBY",
    source: "Coursera",
  },
  {
    title: "Responsive Web Design",
    icon: (
      <img
        src={ResponsiveDesign}
        alt="Responsive Web Design"
        className="w-6 h-6 filter"
      />
    ),
    description:
      "Responsive web design ensures websites look and function well on all devices, adjusting layout and content dynamically based on screen size.",
    url: "https://freecodecamp.org/certification/fcc84d3b213-5764-4124-ba67-7abc1db4d978/responsive-web-design",
    source: "freeCodeCamp",
  },
  {
    title: "Version Control",
    icon: (
      <img
        src={teamCollaboration}
        alt="Responsive Web Design"
        className="w-6 h-6 filter"
      />
    ),
    description:
      "Efficient version control with Git, focusing on branch management, code collaboration, and maintaining a clean commit history.",
    url: "https://www.coursera.org/account/accomplishments/verify/3AM3E3V6AZ32",
    source: "Coursera",
  },
  {
    title: "Problem Solving (Intermediate) Certificate",
    icon: <Lightbulb />,
    description:
      "The Problem Solving (Intermediate) Certificate demonstrates proficiency in analyzing and solving moderately complex problems using logical and analytical thinking skills.",
    url: "https://www.hackerrank.com/certificates/e0e76dfa30ef",
    source: "HackerRank",
  },
  {
    title: "JavaScript for Web Development",
    icon: (
      <img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
        alt="JavaScript"
        className="w-6 h-6 filter"
      />
    ),
    description:
      "The JavaScript for Web Development certificate validates skills in creating dynamic and interactive web applications using JavaScript programming.",
    url: "https://www.coursera.org/account/accomplishments/records/39WZKMVDXGXG",
    source: "Coursera",
  },
  {
    title: "JavaScript (Intermediate) Certificate",
    icon: (
      <img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
        alt="JavaScript"
        className="w-6 h-6 filter"
      />
    ),
    description:
      "The JavaScript for Web Development certificate validates skills in creating dynamic and interactive web applications using JavaScript programming.",
    url: "https://www.hackerrank.com/certificates/iframe/ff73c0f339f3",
    source: "HackerRank",
  },
];

export const skills = {
  frontend: [
    {
      name: "HTML",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
          alt="HTML"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "CSS",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
          alt="CSS"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "JavaScript",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
          alt="JavaScript"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "React",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
          alt="React"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Redux",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg"
          alt="Redux"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Next.js",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
          alt="Next.js"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "TypeScript",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
          alt="TypeScript"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "jQuery",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg"
          alt="jQuery"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Bootstrap",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"
          alt="Bootstrap"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "SASS",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg"
          alt="SASS"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Tailwind CSS",
      icon: (
        <img src={Tailwind} alt="Tailwind CSS" className="w-6 h-6 filter" />
      ),
    },
    {
      name: "LESS",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/less/less-plain-wordmark.svg"
          alt="LESS"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Responsive Design",
      icon: (
        <img
          src={ResponsiveDesign}
          alt="Responsive Design"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Design Systems",
      icon: (
        <img
          src={DesignSystems}
          alt="Design Systems"
          className="w-6 h-6 filter"
        />
      ),
    },
  ],
  backend: [
    {
      name: "Node.js",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
          alt="Node.js"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "PHP",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg"
          alt="PHP"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Wordpress",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg"
          alt="Wordpress"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "MongoDB",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
          alt="MongoDB"
          className="w-6 h-6 filter"
        />
      ),
    },
  ],
  tools: [
    {
      name: "Git",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
          alt="Git"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "GitHub",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
          alt="GitHub"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Jira",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg"
          alt="Jira"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "VS Code",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"
          alt="VS Code"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Webpack",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/webpack/webpack-original.svg"
          alt="Webpack"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Babel",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/babel/babel-original.svg"
          alt="Babel"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "ESLint",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eslint/eslint-original.svg"
          alt="ESLint"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Prettier",
      icon: <img src={Prettier} alt="Prettier" className="w-6 h-6 filter" />,
    },
    {
      name: "GitHub Copilot",
      icon: (
        <img
          src="https://img.icons8.com/windows/32/FFFFFF/github-copilot.png"
          alt="GitHub Copilot"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "ChatGPT",
      icon: (
        <img
          src="https://img.icons8.com/ios-filled/50/FFFFFF/chatgpt.png"
          alt="ChatGPT"
          className="w-6 h-6 filter"
        />
      ),
    },
  ],
  cmsIntegration: [
    {
      name: "AEM",
      icon: (
        <img
          src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/adobe-experience-manager-aem-icon.png"
          alt="AEM"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Salesforce",
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/salesforce/salesforce-original.svg"
          alt="Salesforce"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Sitecore",
      icon: (
        <img
          src="https://img.icons8.com/ios-filled/50/FFFFFF/sitecore.png"
          alt="Sitecore"
          className="w-6 h-6 filter"
        />
      ),
    },
  ],
  bestPractices: [
    {
      name: "WCAG Accessibility",
      icon: (
        <img
          src="https://img.icons8.com/ios-filled/50/FFFFFF/accessibility2.png"
          alt="WCAG Accessibility"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Performance Optimization",
      icon: (
        <img
          src="https://img.icons8.com/ios-filled/50/FFFFFF/speed.png"
          alt="Performance Optimization"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Lazy Loading",
      icon: (
        <img src={LazyLoading} alt="Lazy Loading" className="w-6 h-6 filter" />
      ),
    },
    {
      name: "Code Splitting",
      icon: (
        <img
          src="https://img.icons8.com/ios-filled/50/FFFFFF/code.png"
          alt="Code Splitting"
          className="w-6 h-6 filter"
        />
      ),
    },
  ],
  softSkills: [
    {
      name: "Problem Solving",
      icon: (
        <img
          src="https://img.icons8.com/ios-filled/50/FFFFFF/idea.png"
          alt="Problem Solving"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Communication",
      icon: (
        <img
          src="https://img.icons8.com/ios-filled/50/FFFFFF/communication.png"
          alt="Communication"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Team Collaboration",
      icon: (
        <img
          src={teamCollaboration}
          alt="Team Collaboration"
          className="w-6 h-6 filter"
        />
      ),
    },
    {
      name: "Agile Thinking",
      icon: (
        <img
          src={AgileThinking}
          alt="Agile Thinking"
          className="w-6 h-6 filter"
        />
      ),
    },
  ],
};

export const education = [
  {
    year: "2011 - 2015",
    degree: "BA - Delhi University",
    description:
      "Comprehensive liberal arts education with a focus on developing critical thinking, communication, and analytical skills.",
  },
  {
    year: "2014 - 2017",
    degree: "Software Engineering - NIIT",
    description:
      "In-depth training in software development, programming languages, and application design with a focus on practical skills and industry standards.",
  },
];

export const projects = [
  {
    title: "MSD",
    image:
      "https://www.msd.com/wp-content/themes/cex-wpvip-mhh-mhh2-msd-theme/images/msd-logo.svg",
    techUsed: "HTML, CSS JavaScript, Salesforce",
    description:
      "Developed and integrated responsive UI components in Salesforce, enhancing web accessibility and ensuring seamless user experiences across all devices. Collaborated with the Salesforce team to gather client requirements and deliver effective solutions.",
    livePreview: "",
  },
  {
    title: "SGPO",
    image:
      "https://www.sgpo.gov.sg/images/SGPO%20logos/SGPO_logo_FOR_WEBSITE_13June25.png",
    techUsed: "HTML, CSS, Bootstrap, jquery, JavaScript, Sitecore",
    description:
      "Developed and integrated responsive UI/UX components in Sitecore, focusing on enhancing web performance and creating reusable elements. Utilized Sitecore API to fetch and display data dynamically using JavaScript, ensuring a seamless and interactive user experience. Collaborated on optimizing site functionality, providing robust solutions that deliver both efficiency and a high-quality interface.",
    livePreview: "https://www.sgpo.gov.sg/",
  },
  {
    title: "CarBoli",
    image: "https://carboli.com/Images/logo%202.png",
    techUsed: "HTML, CSS JavaScript, React js",
    description:
      "Created reusable and dynamic React components to enhance code maintainability and scalability. This approach helped in reducing the development time for new features and updates.",
    livePreview: "https://carboli.com/",
  },
  {
    title: "BDO Unibank, Inc.",
    image:
      "https://www.bdo.com.ph/content/dam/bdounibank/en-ph/global/logos/logo-BDO-transparent.svg",
    techUsed: "HTML,Bootstrap,JS,Jquery,AEM",
    description:
      "New BDO Unibank Website project, BDO wants to enhance digital touch points that will deliver a positive user experience and drive greater customer engagement, this would be done using Adobe Experience Manager (AEM).",
    livePreview: "https://www.bdo.com.ph/personal",
  },
  {
    title: "Saaj Decor",
    image: "https://saajdecor.com/wp-content/uploads/2022/05/saaj-logo1.jpg",
    techUsed: "HTML,CSS,JS,Wordpress",
    description:
      "At Saaj, we design trendsetting wall art for cozy spaces that invites and inspires. We strongly believe in constructing simple comforts at home with nature-inspired color palettes, laid-back styles, and aesthetic patterns through premium artworks that look and feel personal to you.",
    livePreview: "https://saajdecor.com/",
  },
  {
    title: "Oodles Marketing",
    image:
      "https://www.oodlesmarketing.com/wp-content/themes/Marketing_theme/image/holistic log.svg",
    techUsed: "HTML,Bootstrap,JS,Jquery,Wordpress",
    description:
      "A seasoned online marketing agency that enhances your brand’s online presence with meaningful audience engagement strategies",
    livePreview: "https://www.oodlesmarketing.com/",
  },
];

export const ownProjects = [
  {
    title: "Next.js Kanban Board",
    image: (
      <img src={kanban} alt="Next.js Kanban Board" className="w-8 h-8 filter" />
    ),
    description: `Developed a dynamic Kanban board application using Next.js 15 and TypeScript, featuring drag-and-drop card management, editable tasks, and modular reusable components. Integrated state management with React hooks and optimized performance for production deployment.`,
    liveDemo: "https://hunny345686.github.io/react-kanban-board-react/",
    sourceCode: "https://github.com/hunny345686/react-kanban-board-react",
  },
  {
    title: "Chat Application",
    image: <img src={chat} alt="Chat Application" className="w-8 h-8 filter" />,
    description: `Built a real-time chat app using Firestore for live message updates and Firebase Auth for secure login. Applied optimistic UI updates and maintained scalability with modular architecture.
`,
    liveDemo: "https://appchating.netlify.app/",
    sourceCode: "https://github.com/hunny345686/ChatApp",
  },
  {
    title: "React Feature Hub",
    image: (
      <img src={multiple} alt="React Feature Hub" className="w-8 h-8 filter" />
    ),
    description: `Built a modular React dashboard to showcase mini-projects: To-Do List, Countdown Timer, Image Gallery, Accordion, File Explorer, and Pagination with company data
• Focused on performance (code-splitting, lazy loading), state management (useReducer/Zustand), and deployed to GitHub Pages
.
`,
    liveDemo: "https://hunny345686.github.io/React-Best-Projects/",
    sourceCode: "https://github.com/hunny345686/React-Best-Projects",
  },
  {
    title: "Filter Products",
    image: (
      <img src={filter} alt="Filter Products" className="w-8 h-8 filter" />
    ),
    description: `Built a modular React dashboard to showcase mini-projects: To-Do List, Countdown Timer, Image Gallery, Accordion, File Explorer, and Pagination with company data
• Focused on performance (code-splitting, lazy loading), state management (useReducer/Zustand), and deployed to GitHub Pages
.
`,
    liveDemo: "https://quickbuyapp.netlify.app/",
    sourceCode: "https://github.com/hunny345686/QuickBuyApp",
  },
  {
    title: "Booking App",
    image: <img src={booking} alt="Booking App" className="w-8 h-8 filter" />,
    description: `Built a modular React dashboard to showcase mini-projects: To-Do List, Countdown Timer, Image Gallery, Accordion, File Explorer, and Pagination with company data
• Focused on performance (code-splitting, lazy loading), state management (useReducer/Zustand), and deployed to GitHub Pages
.
`,
    liveDemo: "https://prem-booking-app.netlify.app/",
    sourceCode: "https://github.com/hunny345686/BookingApp",
  },
  {
    title: "Frontend All Projects",
    image: (
      <img
        src={frontend}
        alt="Frontend All Projects"
        className="w-8 h-8 filter"
      />
    ),
    description: `These projects involve building user interfaces using HTML, CSS, and Bootstrap, with functionality
                    implemented through JavaScript and jQuery. Emphasis is on creating responsive, visually appealing
                    designs, while ensuring dynamic and interactive user experiences through robust scripting and library
                    usage.`,
    liveDemo: "https://hunny345686.github.io/Projects/",
    sourceCode: "https://github.com/hunny345686/Projects",
  },
];

export const navigationItems = [
  {
    id: 1,
    name: "Profile",
    subName: "profile",
    icon: <img src={Profile} alt="Profile" className="w-8 h-8 filter" />,
  },
  {
    id: 2,
    name: "Work Experience",
    subName: "experience",
    icon: <img src={Experience} alt="experience" className="w-8 h-8 filter" />,
  },
  {
    id: 3,
    name: "Professional Projects",
    subName: "professional-projects",
    icon: (
      <img src={ProP} alt="Professional Projects" className="w-8 h-8 filter" />
    ),
  },
  {
    id: 4,
    name: "Personal Projects",
    subName: "personal-project",
    icon: <img src={PerP} alt="Personal Projects" className="w-8 h-8 filter" />,
  },
  {
    id: 5,
    name: "Certifications",
    subName: "certifications",
    icon: (
      <img src={Certificate} alt="Certifications" className="w-8 h-8 filter" />
    ),
  },
  {
    id: 6,
    name: "skills",
    subName: "skills",
    icon: <img src={Skill} alt="Skills" className="w-8 h-8 filter" />,
  },
  {
    id: 7,
    name: "Education",
    subName: "education",
    icon: <img src={Education} alt="Education" className="w-6 h-6 filter" />,
  },
];
