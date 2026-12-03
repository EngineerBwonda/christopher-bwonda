import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import styles from "../styles/project.module.css";

const projects = [
  {
    title: "Nexus Africa",
    category: "Personal website",
    description:
      "A responsive portfolio for introducing my work, sharing the technologies I use, and making it easy to get in touch.",
    technologies: ["Next.js", "React", "CSS Modules"],
    visual: "portfolio",
    liveUrl: "https://nexus-africa-two.vercel.app/",
    sourceUrl: "https://github.com",
  },
  {
    title: "Panati Company",
    category: "Automation",
    description:
      "A home for scripts and integrations that simplify repeatable tasks and connect everyday development workflows.",
    technologies: ["Python", "Node.js", "n8n"],
    visual: "automation",
    liveUrl: "https://pamati-company-wheat.vercel.app/",
    sourceUrl: "https://github.com",
  },
  {
    title: "Full-stack Web App",
    category: "Web application",
    description:
      "A full-stack application concept combining a clear, accessible interface with a structured API and persistent data.",
    technologies: ["React", "Express", "MySQL"],
    visual: "webapp",
    liveUrl: "https://your-webapp-url.com",
    sourceUrl: "https://github.com",
  },
];

function ProjectPreview({ variant, url, title }) {
  const content = (
    <div className={`${styles.preview} ${styles[variant]}`} aria-hidden="true">
      <div className={styles.previewBar}>
        <span />
        <span />
        <span />
        <i />
      </div>
      <div className={styles.previewContent}>
        <div className={styles.previewSidebar}>
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className={styles.previewMain}>
          <span className={styles.previewTitle} />
          <span className={styles.previewSubtitle} />
          <div className={styles.previewTiles}>
            <span />
            <span />
            <span />
          </div>
          <span className={styles.previewLine} />
          <span className={styles.previewLine} />
        </div>
      </div>
    </div>
  );

  if (!url) return content;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className={styles.previewLink}
      aria-label={`Open ${title}`}
    >
      {content}
    </a>
  );
}

export default function Project() {
  return (
    <section
      className={styles.section}
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className={styles.container}>
        <div className={styles.sectionIntro}>
          <p className={styles.eyebrow}>A selection of my work</p>
          <h2 className={styles.heading} id="projects-heading">
            Featured Projects
          </h2>
          <p className={styles.introText}>
            A few things I&apos;ve been building with the technologies I use.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <article className={styles.card} key={project.title}>
              <ProjectPreview
                variant={project.visual}
                url={project.liveUrl || project.sourceUrl}
                title={project.title}
              />

              <div className={styles.cardBody}>
                <div className={styles.cardMeta}>
                  <span className={styles.category}>{project.category}</span>
                  <span className={styles.projectNumber}>0{index + 1}</span>
                </div>

                <h3 className={styles.cardTitle}>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.titleLink}
                    >
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>

                <p className={styles.description}>{project.description}</p>

                <ul className={styles.technologyList} aria-label="Technologies">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                {(project.sourceUrl || project.liveUrl) && (
                  <div className={styles.cardLinks}>
                    {project.sourceUrl && (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {/* <FaGithub aria-hidden="true" /> Source code */}
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View project{" "}
                        <FaArrowUpRightFromSquare aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
// import styles from "../styles/project.module.css";

// const projects = [
//   {
//     title: "Developer Portfolio",
//     category: "Personal website",
//     description:
//       "A responsive portfolio for introducing my work, sharing the technologies I use, and making it easy to get in touch.",
//     technologies: ["Next.js", "React", "CSS Modules"],
//     visual: "portfolio",
//   },
//   {
//     title: "Workflow Automation",
//     category: "Automation",
//     description:
//       "A home for scripts and integrations that simplify repeatable tasks and connect everyday development workflows.",
//     technologies: ["Python", "Node.js", "n8n"],
//     visual: "automation",
//   },
//   {
//     title: "Full-stack Web App",
//     category: "Web application",
//     description:
//       "A full-stack application concept combining a clear, accessible interface with a structured API and persistent data.",
//     technologies: ["React", "Express", "MySQL"],
//     visual: "webapp",
//   },
// ];

// function ProjectPreview({ variant }) {
//   return (
//     <div
//       className={`${styles.preview} ${styles[variant]}`}
//       aria-hidden="true"
//     >
//       <div className={styles.previewBar}>
//         <span />
//         <span />
//         <span />
//         <i />
//       </div>
//       <div className={styles.previewContent}>
//         <div className={styles.previewSidebar}>
//           <span />
//           <span />
//           <span />
//           <span />
//         </div>
//         <div className={styles.previewMain}>
//           <span className={styles.previewTitle} />
//           <span className={styles.previewSubtitle} />
//           <div className={styles.previewTiles}>
//             <span />
//             <span />
//             <span />
//           </div>
//           <span className={styles.previewLine} />
//           <span className={styles.previewLine} />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function Project() {
//   return (
//     <section className={styles.section} id="projects" aria-labelledby="projects-heading">
//       <div className={styles.container}>
//         <div className={styles.sectionIntro}>
//           <p className={styles.eyebrow}>A selection of my work</p>
//           <h2 className={styles.heading} id="projects-heading">
//             Featured Projects
//           </h2>
//           <p className={styles.introText}>
//             A few things I&apos;ve been building with the technologies I use.
//           </p>
//         </div>

//         <div className={styles.grid}>
//           {projects.map((project, index) => (
//             <article className={styles.card} key={project.title}>
//               <ProjectPreview variant={project.visual} />
//               <div className={styles.cardBody}>
//                 <div className={styles.cardMeta}>
//                   <span className={styles.category}>{project.category}</span>
//                   <span className={styles.projectNumber}>
//                     0{index + 1}
//                   </span>
//                 </div>
//                 <h3 className={styles.cardTitle}>{project.title}</h3>
//                 <p className={styles.description}>{project.description}</p>
//                 <ul className={styles.technologyList} aria-label="Technologies">
//                   {project.technologies.map((technology) => (
//                     <li key={technology}>{technology}</li>
//                   ))}
//                 </ul>
//                 {(project.sourceUrl || project.liveUrl) && (
//                   <div className={styles.cardLinks}>
//                     {project.sourceUrl && (
//                       <a href={project.sourceUrl} target="_blank" rel="noreferrer">
//                         <FaGithub aria-hidden="true" />
//                         Source code
//                       </a>
//                     )}
//                     {project.liveUrl && (
//                       <a href={project.liveUrl} target="_blank" rel="noreferrer">
//                         View project
//                         <FaArrowUpRightFromSquare aria-hidden="true" />
//                       </a>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
