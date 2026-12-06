import {
  FiArrowUp,
  FiArrowUpRight,
  FiLinkedin,
  FiMail,
  FiMessageCircle,
  FiPhone,
} from "react-icons/fi";
import styles from "../styles/footer.module.css";

const Footer = () => (
  <footer className={styles.footer} id="contact">
    <div className={styles.shell}>
      <div className={styles.ctaPanel}>
        <div className={styles.ctaCopy}>
          <p className={styles.eyebrow}>
            <span className={styles.statusDot} />
            Available for opportunities
          </p>
          <h2>Have a project in mind?</h2>
          <p className={styles.ctaDescription}>
            Let&apos;s build something thoughtful, useful, and made to last.
          </p>
        </div>
        <a
          className={styles.ctaButton}
          href="https://wa.me/+254703275941"
          target="_blank"
          rel="noopener noreferrer"
        >
          Start a conversation
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <div className={styles.footerMain}>
        <div className={styles.brand}>
          <a className={styles.logo} href="#home">
            <span aria-hidden="true">&lt;/&gt;</span>
            Christopher Bwonda
          </a>
          <p>
            Full-stack software engineer building impactful digital products.
          </p>
        </div>

        <nav className={styles.navigation} aria-label="Footer navigation">
          <h3>Explore</h3>
          <a href="#about">About</a>
          <a href="#stack">Technologies</a>
          <a href="#projects">Projects</a>
        </nav>

        <div className={styles.contact}>
          <h3>Get in touch</h3>
          <a href="mailto:christopherbwonda3@gmail.com">
            <FiMail aria-hidden="true" />
            christopherbwonda3@gmail.com
          </a>
          <a href="tel:+254703275941">
            <FiPhone aria-hidden="true" />
            +254 703 275 941
          </a>
          <a
            href="https://wa.me/254703275941"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiMessageCircle aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href="https://www.linkedin.com/in/christopher-bwonda-osoro/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiLinkedin aria-hidden="true" />
            LinkedIn
          </a>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>© 2026 Christopher Bwonda. Built with care.</p>
        <a href="#home">
          Back to top
          <FiArrowUp aria-hidden="true" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
