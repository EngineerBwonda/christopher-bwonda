import Image from "next/image";
import SocialLinks from "./socialink";
import styles from "../styles/hero.module.css";

const Hero = () => {
  return (
    <main className={styles.heroSection} id="home">
      <div className={styles.orbOne} />
      <div className={styles.orbTwo} />
      <div className={styles.shell}>
        <section className={styles.content} id="about">
          <div className={styles.eyebrow}>
            <span className={styles.statusDot} />
            Available for opportunities
          </div>

          <p className={styles.kicker}>Hello, I&apos;m</p>
          <h1 className={styles.title}>
            Christopher``
            <span>Bwonda.</span>
          </h1>
          <h2 className={styles.role}>
            Full-stack <span>software engineer</span>
          </h2>

          <p className={styles.description}>
            I build thoughtful digital products with TypeScript, React, Node.js,
            and Spring Boot — combining clean architecture with interfaces that
            feel fast, polished, and human.
          </p>

          <SocialLinks />

          <div
            className={styles.stack}
            id="stack"
            aria-label="Technology stack"
          >
            <span>TypeScript</span>
            <span>React</span>
            <span>Node.js</span>
            <span>Spring Boot</span>
          </div>
        </section>

        <section className={styles.visual} aria-label="Profile portrait">
          <div className={styles.codeCard} aria-hidden="true">
            <div className={styles.codeHeader}>
              <i />
              <i />
              <i />
            </div>
            <pre>
              <span>const</span> engineer = {"{"}
              {"\n"} craft: <b>&quot;quality&quot;</b>,{"\n"} stack:{" "}
              <b>&quot;modern&quot;</b>,{"\n"}
              {"}"}
            </pre>
          </div>
          <div className={styles.profileContainer}>
            <div className={styles.dashedRing} />
            <div className={styles.profileFrame}>
              <Image
                src="/engineer.jpeg"
                alt="Christopher Bwonda"
                fill
                priority
                sizes="(max-width: 900px) 280px, 390px"
                className={styles.profileImage}
              />
            </div>
          </div>
          <div className={styles.experienceCard}>
            <strong>03+</strong>
            <span>
              Years of
              <br />
              experience
            </span>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Hero;
