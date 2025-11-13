import React from "react";

import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About </h2>

      <div className={styles.content}>
        <img
          src={getImageUrl("about/aboutImage.png")}
          alt="Ayush working on a laptop"
          className={styles.aboutImage}
        />

        <ul className={styles.aboutItems}>
          
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/cursorIcon.png")} alt="Frontend icon" />
            <div className={styles.aboutItemText}>
              <h3>Full-Stack Developer</h3>
              <p>
                I build scalable and responsive web applications using the MERN stack.
                My projects include features like authentication, payments,
                real-time chat, and video calling.
              </p>
            </div>
          </li>

          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/serverIcon.png")} alt="Backend icon" />
            <div className={styles.aboutItemText}>
              <h3>Backend & API Engineer</h3>
              <p>
                I specialize in writing clean, optimized backend systems using
                Node.js, Express, and MongoDB with a strong focus on security,
                performance, and system design.
              </p>
            </div>
          </li>

          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/uiIcon.png")} alt="DSA icon" />
            <div className={styles.aboutItemText}>
              <h3>Competitive Programmer</h3>
              <p>
                I have solved 1000+ problems across LeetCode, GFG, CodeChef, and
                Codeforces. Achievements include Rank 178 in LeetCode BiWeekly 150,
                Rank 369 in CodeChef Starters, and NTSE Scholar recognition.
              </p>
            </div>
          </li>

        </ul>
      </div>
    </section>
  );
};
