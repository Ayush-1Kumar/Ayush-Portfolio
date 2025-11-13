import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>

      <div className={styles.content}>
        <h1 className={styles.title}>
          Hi, I'm <span>Ayush Kumar</span>
        </h1>

        <p className={styles.description}>
          A passionate <strong>Full-Stack Developer</strong> and 
          <strong> Competitive Programmer</strong> with strong problem-solving skills.  
          I build scalable products using the <strong>MERN stack</strong> and have created 
          production-level projects like <strong>Medico</strong> and 
          <strong> CrowdCraft</strong>.  
          <br /><br />
          With <strong>1000+ DSA problems solved</strong> across LeetCode, CodeChef,
          GFG, and Codeforces, I enjoy designing clean UI, writing efficient 
          backend logic, and solving complex challenges through code.
        </p>

        <div className={styles.buttons}>
          <a
            href="mailto:ayush.kr001ak@gmail.com"
            className={styles.contactBtn}
          >
            Contact Me
          </a>

          <a
            href="https://drive.google.com/file/d/1C-Djyp0kCELaD9OKShxVwZilpCIuS1mx/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.resumeBtn}
          >
            Resume
          </a>
        </div>
      </div>

      <img
        src={getImageUrl("hero/Profile.png")}
        alt="Ayush Kumar profile"
        className={styles.heroImg}
      />

      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
