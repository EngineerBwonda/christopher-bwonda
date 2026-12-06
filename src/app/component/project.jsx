// const projects = [
//   {
//     title: "Nexus Africa",
//     category: "Digital solutions website",
//     description:
//       "A modern digital solutions website showcasing web development, mobile applications, custom software and digital marketing services.",
//     technologies: ["Next.js", "React", "CSS Modules", "Tailwind", "Supabase"],
//     imageUrl:
//       "https://image.thum.io/get/width/1200/crop/800/noanimate/https://nexus-africa-two.vercel.app/",
//     liveUrl: "https://nexus-africa-two.vercel.app/",
//     sourceUrl: "https://github.com",
//   },
//   {
//     title: "Pamati Company",
//     category: "Corporate website",
//     description:
//       "A corporate website for an international commodities trading business, featuring global markets, investment solutions and supply chain management.",
//     technologies: ["Next.js", "Node.js", "Supabase", "Bootstrap", "Sender"],
//     imageUrl:
//       "https://image.thum.io/get/width/1200/crop/800/noanimate/https://pamati-company-v4qj.vercel.app/",
//     liveUrl: "https://pamati-company-v4qj.vercel.app/",
//     sourceUrl: "https://github.com",
//   },
//   {
//     title: "Senate Liaison Office System",
//     category: "Enterprise management system",
//     description:
//       "An institutional management platform featuring document management, correspondence tracking, meeting coordination, delegation management, real-time team chat and role-based dashboards.",
//     technologies: ["Next.js", "Express", "PostgreSQL", "Tailwind", "Supabase"],
//     imageUrl: "/projects/senate-dashboard.png",
//     liveUrl: "YOUR_SENATE_APP_URL",
//     sourceUrl: "YOUR_GITHUB_URL",
//   },
// ];

//==================================================================================================================================================================================================
import Image from "next/image";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import styles from "../styles/project.module.css";

const projects = [
  {
    title: "Nexus Africa",
    category: "Digital solutions website",
    description:
      "A modern digital solutions website showcasing professional web development, mobile applications, custom software and digital marketing services. Designed with a responsive interface to communicate brand value, showcase services and convert visitors into potential clients.",
    technologies: ["Next.js", "React", "CSS Modules", " Tailwind", "Supabase"],
    visual: "portfolio",
    imageUrl: "/nexus.png",
    liveUrl: "https://nexus-africa-two.vercel.app/",
    sourceUrl: "https://github.com",
  },
  {
    title: "Pamati Company",
    category: "Corporate website",
    description:
      "A professional corporate website for an international commodities trading business, featuring investment solutions, global commodity markets, supply chain management and logistics services. Built to establish brand credibility and connect businesses with global trading opportunities.",
    technologies: ["Nextjs", "Node.js", "supabase", "bootstrap", "sender"],
    visual: "automation",
    imageUrl: "/pamati.png",
    liveUrl: "https://pamati-company-v4qj.vercel.app/",
    sourceUrl: "https://github.com",
  },
  {
    title: "Office Management System",
    category: "Web application",
    description:
      "A comprehensive institutional management system streamlining  Office operations through document management, correspondence tracking, meeting coordination, delegation management, real-time team chat, reporting and role-based access control.",
    technologies: ["Nextjs", "Express", "Postgres", "Tailwind", "Supabase"],
    visual: "webapp",
    imageUrl: "/office-site.png",
    liveUrl: "https://your-webapp-url.com",
    sourceUrl: "https://github.com",
  },
];

function ProjectPreview({ variant, imageUrl, url, title }) {
  const content = (
    <div
      className={`${styles.preview} ${styles[variant]} ${
        imageUrl ? styles.previewWithImage : ""
      }`}
      aria-hidden="true"
    >
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt=""
          fill
          sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 900px) 50vw, 33vw"
          className={styles.previewImage}
        />
      ) : (
        <>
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
        </>
      )}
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
                imageUrl={project.imageUrl}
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
//==================================================================================================================================================================================================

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
