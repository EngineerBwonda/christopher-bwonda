import {
  FaCode,
  FaDatabase,
  FaLightbulb,
  FaMicrochip,
  FaSlidersH,
  FaTools,
  FaUsers,
  FaCube,
} from "react-icons/fa";
import {
  SiBootstrap,
  SiDocker,
  SiExpress,
  SiFlask,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiJavascript,
  SiKubernetes,
  SiLinux,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVscodium,
} from "react-icons/si";
import styles from "../styles/technicalskill.module.css";

const skillCards = [
  {
    title: "Frontend Engineering",
    icon: FaCode,
    description:
      "Designing and developing scalable, high-performance web applications with React.js, focusing on clean architecture, maintainable code, optimized rendering, and seamless user experiences across devices.",
    skills: [
      { label: "React.js", icon: SiReact },
      { label: "HTML5", icon: FaCode },
      { label: "CSS3", icon: FaCode },
      { label: "Bootstrap", icon: SiBootstrap },
      { label: "Tailwind", icon: SiTailwindcss },
      { label: "JavaScript", icon: SiJavascript },
    ],
  },

  {
    title: "Automation & Scripting",
    icon: FaSlidersH,
    description:
      "Creating efficient scripts and automation tools to streamline repetitive tasks, enhance productivity, and ensure consistent results across development workflows.",
    skills: [
      { label: "Python", icon: SiPython },
      { label: "Bash", icon: FaCode },
      { label: "PowerShell", icon: FaCode },
      { label: "Node.js", icon: SiNodedotjs },
      { label: "n8n", icon: FaSlidersH },
    ],
  },
  {
    title: "Backend Development",
    icon: FaSlidersH,
    description:
      "Building secure and scalable backend services using Node.js and Express.js, implementing structured architecture patterns and efficient database integration to ensure reliability and performance.",
    skills: [
      { label: "Node.js", icon: SiNodedotjs },
      { label: "Express.js", icon: SiExpress },
      { label: "Python", icon: SiPython },
      { label: "Flask", icon: SiFlask },
      { label: "REST APIs", icon: FaCode },
    ],
  },
  {
    title: "Database Systems",
    icon: FaDatabase,
    description:
      "Designing relational database schemas and writing optimized queries to maintain data integrity, performance efficiency, and scalable application behavior.",
    skills: [
      { label: "SQL Server", icon: SiPostgresql },
      { label: "MySQL", icon: SiMysql },
      { label: "Oracle", icon: FaDatabase },
    ],
  },
  {
    title: "Containerization & DevOps",
    icon: FaCube,
    description:
      "Packaging applications and their dependencies into portable containers for consistent, reproducible environments from development to production. Comfortable building and running Docker images, orchestrating multi-container setups, and supporting automated, CI-driven deployment workflows.",
    skills: [
      { label: "Docker", icon: SiDocker },
      { label: "Kubernetes", icon: SiKubernetes },
      { label: "GitHub Actions", icon: SiGithubactions },
      { label: "Linux", icon: SiLinux },
    ],
  },
  {
    title: "Computer Science Foundation",
    icon: FaMicrochip,
    description:
      "Applying core engineering fundamentals to architect structured, maintainable, and scalable software systems.",
    skills: [
      { label: "Data Structures", icon: FaDatabase },
      { label: "Algorithms", icon: FaCode },
      { label: "Software Engineering", icon: FaTools },
    ],
  },
  {
    title: "Development Tools",
    icon: FaTools,
    description:
      "Managing version control, API testing, and structured development workflows to maintain clean, collaborative, and production-ready codebases.",
    skills: [
      { label: "Git", icon: SiGit },
      { label: "GitHub", icon: SiGithub },
      { label: "VS Code", icon: SiVscodium },
      { label: "Postman", icon: FaSlidersH },
      { label: "Docker", icon: SiDocker },
    ],
  },
  {
    title: "Soft Skills",
    icon: FaLightbulb,
    description:
      "Applying analytical thinking to break down complex problems, working effectively in teams, and adapting quickly to new technologies and changing requirements.",
    skills: [
      { label: "Problem Solving", icon: FaLightbulb },
      { label: "Team Collaboration", icon: FaUsers },
      { label: "Adaptability", icon: FaSlidersH },
    ],
  },
];

export default function TechnicalSkill() {
  return (
    <section className={styles.section} id="skills">
      <div className={styles.container}>
        <h2 className={styles.heading}>Technical Skills</h2>

        <div className={styles.grid}>
          {skillCards.map(({ title, icon: TitleIcon, description, skills }) => (
            <article className={styles.card} key={title}>
              <div className={styles.cardHeader}>
                <span className={styles.iconWrap}>
                  <TitleIcon aria-hidden="true" />
                </span>
                <h3>{title}</h3>
              </div>

              <p className={styles.description}>{description}</p>

              <div className={styles.skillList}>
                {skills.map(({ label, icon: SkillIcon }) => (
                  <span className={styles.skill} key={label}>
                    <SkillIcon aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// import {
//   FaCode,
//   FaDatabase,
//   FaLightbulb,
//   FaMicrochip,
//   FaSlidersH,
//   FaTools,
//   FaUsers,
// } from "react-icons/fa";
// import {
//   SiBootstrap,
//   SiDocker,
//   SiExpress,
//   SiFlask,
//   SiGit,
//   SiGithub,
//   SiJavascript,
//   SiMysql,
//   SiNodedotjs,
//   SiPostgresql,
//   SiPython,
//   SiReact,
//   SiTailwindcss,
//   SiTypescript,
//   SiVscodium,
// } from "react-icons/si";
// import styles from "../styles/technicalskill.module.css";

// const skillCards = [
//   {
//     title: "Frontend Engineering",
//     icon: FaCode,
//     description:
//       "Designing and developing scalable, high-performance web applications with React.js, focusing on clean architecture, maintainable code, optimized rendering, and seamless user experiences across devices.",
//     skills: [
//       { label: "React.js", icon: SiReact },
//       { label: "HTML5", icon: FaCode },
//       { label: "CSS3", icon: FaCode },
//       { label: "Bootstrap", icon: SiBootstrap },
//       { label: "Tailwind", icon: SiTailwindcss },
//       { label: "JavaScript", icon: SiJavascript },
//     ],
//   },

//   {
//     title: "Automation & Scripting",
//     icon: FaSlidersH,
//     description:
//       "Creating efficient scripts and automation tools to streamline repetitive tasks, enhance productivity, and ensure consistent results across development workflows.",
//     skills: [
//       { label: "Python", icon: SiPython },
//       { label: "Bash", icon: FaCode },
//       { label: "PowerShell", icon: FaCode },
//       { label: "Node.js", icon: SiNodedotjs },
//       { label: "n8n", icon: FaSlidersH },
//     ],
//   },
//   {
//     title: "Backend Development",
//     icon: FaSlidersH,
//     description:
//       "Building secure and scalable backend services using Node.js and Express.js, implementing structured architecture patterns and efficient database integration to ensure reliability and performance.",
//     skills: [
//       { label: "Node.js", icon: SiNodedotjs },
//       { label: "Express.js", icon: SiExpress },
//       { label: "Python", icon: SiPython },
//       { label: "Flask", icon: SiFlask },
//       { label: "REST APIs", icon: FaCode },
//     ],
//   },
//   {
//     title: "Database Systems",
//     icon: FaDatabase,
//     description:
//       "Designing relational database schemas and writing optimized queries to maintain data integrity, performance efficiency, and scalable application behavior.",
//     skills: [
//       { label: "SQL Server", icon: SiPostgresql },
//       { label: "MySQL", icon: SiMysql },
//       { label: "Oracle", icon: FaDatabase },
//     ],
//   },
//   {
//     title: "Computer Science Foundation",
//     icon: FaMicrochip,
//     description:
//       "Applying core engineering fundamentals to architect structured, maintainable, and scalable software systems.",
//     skills: [
//       { label: "Data Structures", icon: FaDatabase },
//       { label: "Algorithms", icon: FaCode },
//       { label: "Software Engineering", icon: FaTools },
//     ],
//   },
//   {
//     title: "Development Tools",
//     icon: FaTools,
//     description:
//       "Managing version control, API testing, and structured development workflows to maintain clean, collaborative, and production-ready codebases.",
//     skills: [
//       { label: "Git", icon: SiGit },
//       { label: "GitHub", icon: SiGithub },
//       { label: "VS Code", icon: SiVscodium },
//       { label: "Postman", icon: FaSlidersH },
//       { label: "Docker", icon: SiDocker },
//     ],
//   },
//   {
//     title: "Soft Skills",
//     icon: FaLightbulb,
//     description:
//       "Applying analytical thinking to break down complex problems, working effectively in teams, and adapting quickly to new technologies and changing requirements.",
//     skills: [
//       { label: "Problem Solving", icon: FaLightbulb },
//       { label: "Team Collaboration", icon: FaUsers },
//       { label: "Adaptability", icon: FaSlidersH },
//     ],
//   },
// ];

// export default function TechnicalSkill() {
//   return (
//     <section className={styles.section} id="skills">
//       <div className={styles.container}>
//         <h2 className={styles.heading}>Technical Skills</h2>

//         <div className={styles.grid}>
//           {skillCards.map(({ title, icon: TitleIcon, description, skills }) => (
//             <article className={styles.card} key={title}>
//               <div className={styles.cardHeader}>
//                 <span className={styles.iconWrap}>
//                   <TitleIcon aria-hidden="true" />
//                 </span>
//                 <h3>{title}</h3>
//               </div>

//               <p className={styles.description}>{description}</p>

//               <div className={styles.skillList}>
//                 {skills.map(({ label, icon: SkillIcon }) => (
//                   <span className={styles.skill} key={label}>
//                     <SkillIcon aria-hidden="true" />
//                     {label}
//                   </span>
//                 ))}
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
