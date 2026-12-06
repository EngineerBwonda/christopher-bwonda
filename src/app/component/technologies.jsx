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
  SiKubernetes,
  SiKotlin,
  SiLinux,
  SiKalilinux,
  SiAmazonaws,
  SiGooglecloud,
  SiMicrosoftazure,
  SiFirebase,
  SiMongodb,
  SiRedis,
  SiSupabase,
  SiPrisma,
  SiSequelize,
  SiGraphql,
  SiCanva,
  SiFigma,
  SiBlender,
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
  { name: "Kubernetes", icon: SiDocker, color: "#326ce5" },
  { name: "Kotlin", icon: SiDocker, color: "#0095D5" },
  { name: "Linux OS", icon: SiDocker, color: "#FCC624" },
  { name: "Kali Linux", icon: SiDocker, color: "#557C94" },
  { name: "AWS", icon: SiDocker, color: "#FF9900" },
  { name: "GCP", icon: SiDocker, color: "#4285F4" },
  { name: "Azure", icon: SiDocker, color: "#0078D4" },
  { name: "Firebase", icon: SiDocker, color: "#FFCA28" },
  { name: "MongoDB", icon: SiDocker, color: "#47A248" },
  { name: "Redis", icon: SiDocker, color: "#DC382D" },
  { name: "Supabase", icon: SiDocker, color: "#3ECF8E" },
  { name: "Prisma", icon: SiDocker, color: "#2D3748" },
  { name: "Sequelize", icon: SiDocker, color: "#52B0E7" },
  { name: "GraphQL", icon: SiDocker, color: "#E10098" },
  { name: "Canva", icon: SiDocker, color: "#00C4CC" },
  { name: "Figma", icon: SiDocker, color: "#F24E1E" },
  // { name: "Blender", icon: SiDocker, color: "#F5792A" },
];

// const technologies = [
//   { name: "React", icon: SiReact, color: "#61dafb" },
//   { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
//   { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
//   { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
//   { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
//   { name: "Express", icon: SiExpress, color: "#ffffff" },
//   { name: "Spring Boot", icon: SiSpringboot, color: "#6db33f" },
//   { name: "Python", icon: SiPython, color: "#3776ab" },
//   { name: "Flask", icon: SiFlask, color: "#ffffff" },
//   { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
//   { name: "MySQL", icon: SiMysql, color: "#4479a1" },
//   { name: "Docker", icon: SiDocker, color: "#2496ed" },
//   { name: "Git", icon: SiGit, color: "#f05032" },
//   { name: "GitHub", icon: SiGithub, color: "#ffffff" },
//   { name: "Tailwind", icon: SiTailwindcss, color: "#06b6d4" },
//   { name: "Bootstrap", icon: SiBootstrap, color: "#7952b3" },
//   { name: "Kubernetes", icon: SiKubernetes, color: "#326ce5" },
//   { name: "Kotlin", icon: SiKotlin, color: "#0095D5" },
//   { name: "Linux OS", icon: SiLinux, color: "#FCC624" },
//   { name: "Kali Linux", icon: SiKalilinux, color: "#557C94" },
//   { name: "AWS", icon: SiAmazonaws, color: "#FF9900" },
//   { name: "GCP", icon: SiGooglecloud, color: "#4285F4" },
//   { name: "Azure", icon: SiMicrosoftazure, color: "#0078D4" },
//   { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
//   { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
//   { name: "Redis", icon: SiRedis, color: "#DC382D" },
//   { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
//   { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
//   { name: "Sequelize", icon: SiSequelize, color: "#52B0E7" },
//   { name: "GraphQL", icon: SiGraphql, color: "#E10098" },
//   { name: "Canva", icon: SiCanva, color: "#00C4CC" },
//   { name: "Figma", icon: SiFigma, color: "#F24E1E" },
//   { name: "Blender", icon: SiBlender, color: "#F5792A" },
// ];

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
        {/* <LogoTrack /> */}
      </div>
    </section>
  );
}
