import { FiGithub, FiLinkedin, FiFileText } from "react-icons/fi";
import styles from "../styles/socialinks.module.css";

const SocialLinks = () => {
  return (
    <div className={styles.container} id="contact">
      <a href="mailto:hello@christopherbwonda.dev" className={styles.contactBtn}>
        Let&apos;s talk
      </a>

      <div className={styles.iconGroup}>
        <a href="#about" className={styles.iconBox} aria-label="View resume">
          <FiFileText size={19} />
        </a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className={styles.iconBox} aria-label="LinkedIn">
          <FiLinkedin size={20} />
        </a>
        <a href="https://github.com/" target="_blank" rel="noreferrer" className={styles.iconBox} aria-label="GitHub">
          <FiGithub size={20} />
        </a>
      </div>
    </div>
  );
};

export default SocialLinks;
