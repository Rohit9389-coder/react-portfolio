
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import  netlifyLogo from'./assets/tech_logo/netlify.png';

// Experience Section Logo's
import webverseLogo from './assets/company_logo/w2.png';
import agcLogo from './assets/company_logo/w3.png';
import newtonschoolLogo from './assets/company_logo/w4.png';

// Education Section Logo's
import rbsLogo from './assets/education_logo/c logo.jpg';
import Gyan from './assets/education_logo/slogo.jpg';
import asLogo from './assets/education_logo/slogo2.jpg';

// Project Section Logo's
import foodLogo from './assets/work_logo/food-web-app.png';
import persnol from './assets/work_logo/portfolio.png';
import todoLogo from './assets/work_logo/Todo.jpg.png';
 


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Netlify', logo: netlifyLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: webverseLogo,
      role: "Web Development",
      desc: "Passionate and results-driven Web Developer with [X years] of experience in designing, developing, and deploying responsive and user-friendly web applications. Proficient in modern web technologies including HTML5, CSS3, JavaScript, React.js, Node.js, and RESTful APIs. Skilled in translating client requirements into functional, scalable, and visually appealing digital solutions.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
      
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
      
      ],
    },
    {
      id: 1,
      img: agcLogo,
      role: "  Web design",
      desc: " Creative and detail-oriented Web Designer with [X years] of experience designing visually appealing, responsive, and user-friendly websites. Adept at combining aesthetics with functionality, ensuring seamless user experiences across devices. Skilled in Adobe Creative Suite, Figma, Sketch, HTML, CSS, and modern web design principles.",
      skills: [
        "ReactJS",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
    {
      id: 2,
      img: newtonschoolLogo,
      role: "Fullstack Developer",
      desc: " Proactive Full-Stack Web Developer with [X years] of experience in designing, developing, and deploying dynamic and responsive web applications. Skilled in both front-end and back-end development, with expertise in modern frameworks, databases, and cloud technologies. Adept at translating complex requirements into efficient, scalable, and high-performing web solutions.",
      skills: [
        "HTML",
        "CSS",
        "Javascript",
        "Bootstrap",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: rbsLogo,
      school: "Raja Balwant Singh Management Technical Campus,Khandari Farm Agra",
      date: "Sept 2022 - July 2027",
      desc: "I am Pursuing  Master's degree (MCA) in Computer Applications( Integreted) from , Raja Balwant Singh Management Technical Campus,Khandari Farm Agra. During my time at AKTU, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at AKTU University has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Master of Computer Applications Integreted - MCA  Integreted",
    },
    {
      id: 2,
      img: Gyan,
      school: "Gyan Bharti Inter College, Etah",
      desc: "I completed my class 10 education Gyan Bharti Inter College, Etah,  under the UP board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "UP(XII) - PCM with Computer Science",
    },
    {
      id: 3,
      img: asLogo,
      school: " AS Arya Inter College ,Etah",
      desc: "I completed my class 1@ education from AS Arya Inter College ,Etah, Etah, under the UP board, where I studied Science with Computer.",
      degree: "UP(X), Science with Computer Application",
    },
  ];
  
  export const projects = [
     {
      id: 0,
      title: "To-do web App",
      description:
        "A React-based web application that used to add a list of activity if an activity is complete it will be strunk out and a green tick will appear.",
      image: todoLogo,
      tags: ["React JS", "API", "JavaScript","Tailwind CSS"],
      github: "https://github.com/Rohit9389-coder/todo-web-app",
      webapp: "https://todo-web-app-88dd7f.netlify.app",
    },
    {
      id: 1,
      title: "Food Web App",
      description:
        "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
      image: foodLogo,
      tags: [ "JavaScript", "React JS", "API" ,"Tailwind CSS"],
      github: "https://github.com/Rohit9389-coder",
      webapp: "https://food9389.netlify.app/",
    },
    {
      id: 1,
      title:"Personal-Portfolio",
      description:
        "A full-stack quiz-based platform designed for GATE/UGC NET students to practice previous year questions and create customized tests. The platform offers comprehensive profile stats and detailed results, helping students track and improve their preparation journey effectively.",
      image: persnol,
      tags: ["React JS", "JavaScript","Tailwind css"],
      github: "https://github.com/Rohit9389-coder",
      webapp: "",
    },
   
    
  ];  