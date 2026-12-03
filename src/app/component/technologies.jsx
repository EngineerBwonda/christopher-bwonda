import {
  SiBootstrap,
  SiDocker,
  SiExpress,
  SiFlask,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import styles from "../styles/technologies.module.css";

const technologies = [
  { name: "React", icon: SiReact, color: "#61dafb" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express", icon: SiExpress, color: "#ffffff" },
  { name: "Spring Boot", icon: SiSpringboot, color: "#6db33f" },
  { name: "Python", icon: SiPython, color: "#3776ab" },
  { name: "Flask", icon: SiFlask, color: "#ffffff" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
  { name: "MySQL", icon: SiMysql, color: "#4479a1" },
  { name: "Docker", icon: SiDocker, color: "#2496ed" },
  { name: "Git", icon: SiGit, color: "#f05032" },
  { name: "GitHub", icon: SiGithub, color: "#ffffff" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06b6d4" },
  { name: "Bootstrap", icon: SiBootstrap, color: "#7952b3" },
];

function LogoTrack({ reverse = false }) {
  const row = (
    <div className={styles.sequence}>
      {technologies.map(({ name, icon: Icon, color }) => (
        <div className={styles.logoCard} key={name}>
          <Icon className={styles.logoIcon} style={{ color }} />
          <span>{name}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className={styles.track}>
      <div className={`${styles.marquee} ${reverse ? styles.reverse : ""}`}>
        {row}
        {row}
      </div>
    </div>
  );
}

export default function Technologies() {
  return (
    <section className={styles.section} aria-labelledby="technologies-heading">
      <div className={styles.container}>
        <h2 className={styles.heading} id="technologies-heading">
          The Technologies I Use
        </h2>

        <LogoTrack />
        <LogoTrack reverse />
        <LogoTrack />
      </div>
    </section>
  );
}
