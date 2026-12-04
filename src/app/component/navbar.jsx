"use client";

import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import styles from "../styles/navbar.module.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [activeLink, setActiveLink] = useState("#home");

  const navLinks = [
    { name: "_home", href: "#home" },
    { name: "_about", href: "#about" },
    { name: "_stack", href: "#stack" },
    { name: "_projects", href: "#projects" },
    { name: "_contact-me", href: "#contact" },
  ];

  // Load saved theme
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      document.documentElement.dataset.theme = savedTheme;
    }
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close menu on Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((s) => observer.observe(s));
    return () => sections.forEach((s) => observer.unobserve(s));
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navShell}>
        <a
          className={styles.logo}
          href="#home"
          aria-label="Christopher Bwonda home"
          onClick={() => setOpen(false)}
        >
          <span>&lt;/&gt;</span> Christopher Bwonda
        </a>

        <div className={styles.navRight}>
          <div
            className={`${styles.navLinks} ${open ? styles.navLinksOpen : ""}`}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`${styles.navLink} ${
                  activeLink === link.href ? styles.navLinkActive : ""
                }`}
                onClick={() => setOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>

          <button
            className={`${styles.menuButton} ${open ? styles.menuOpen : ""}`}
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen((c) => !c)}
          >
            <span />
            <span />
            <span />
          </button>

          <button
            className={styles.themeButton}
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "light"}
            onClick={toggleTheme}
          >
            <span className={styles.themeIcon}>
              {theme === "dark" ? (
                <FaSun aria-hidden="true" />
              ) : (
                <FaMoon aria-hidden="true" />
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <div
        className={`${styles.overlay} ${open ? styles.overlayOpen : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
    </nav>
  );
};

export default Navbar;

//  "use client";

// import { useEffect, useState } from "react";
// import { FaMoon, FaSun } from "react-icons/fa";
// import styles from "../styles/navbar.module.css";

// const Navbar = () => {
//   const [open, setOpen] = useState(false);
//   const [theme, setTheme] = useState("dark");
//   const navLinks = [
//     { name: "_home", href: "#home" },
//     { name: "_about", href: "#about" },
//     { name: "_stack", href: "#stack" },
//     { name: "_projects", href: "#projects" },
//     { name: "_contact-me", href: "#contact" },
//   ];

//   useEffect(() => {
//     const savedTheme = window.localStorage.getItem("portfolio-theme");
//     if (savedTheme === "light" || savedTheme === "dark") {
//       setTheme(savedTheme);
//       document.documentElement.dataset.theme = savedTheme;
//     }
//   }, []);

//   const toggleTheme = () => {
//     const nextTheme = theme === "dark" ? "light" : "dark";
//     setTheme(nextTheme);
//     document.documentElement.dataset.theme = nextTheme;
//     window.localStorage.setItem("portfolio-theme", nextTheme);
//   };

//   return (
//     <nav className={styles.navbar}>
//       <div className={styles.navShell}>
//         <a className={styles.logo} href="#home" aria-label="Christopher Bwonda home">
//           <span>&lt;/&gt;</span> Christopher Bwonda
//         </a>

//         <div className={styles.navRight}>
//           <div className={`${styles.navLinks} ${open ? styles.navLinksOpen : ""}`}>
//             {navLinks.map((link) => (
//               <a
//                 key={link.name}
//                 href={link.href}
//                 className={styles.navLink}
//                 onClick={() => setOpen(false)}
//               >
//                 {link.name}
//               </a>
//             ))}
//           </div>

//           <button
//             className={`${styles.menuButton} ${open ? styles.menuOpen : ""}`}
//             type="button"
//             aria-label="Toggle navigation"
//             aria-expanded={open}
//             onClick={() => setOpen((current) => !current)}
//           >
//             <span />
//             <span />
//             <span />
//           </button>

//           <button
//             className={styles.themeButton}
//             type="button"
//             aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
//             aria-pressed={theme === "light"}
//             onClick={toggleTheme}
//           >
//             {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
//           </button>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
