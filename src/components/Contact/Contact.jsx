import React from "react";

import styles from "./Contact.module.css";
import { getImageUrl } from "../../utils";

export const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Get In Touch</h2>
        <p>I’m always open to new opportunities, collaborations, or just a friendly chat.</p>
      </div>

      <ul className={styles.links}>
        <li className={styles.link}>
          <img src={getImageUrl("contact/emailIcon.png")} alt="Email icon" />
          <a href="mailto:ayush.kr001ak@gmail.com">
            ayush.kr001ak@gmail.com
          </a>
        </li>

        <li className={styles.link}>
          <img
            src={getImageUrl("contact/linkedinIcon.png")}
            alt="LinkedIn icon"
          />
          <a
            href="https://www.linkedin.com/in/ayush-kumar-243005271/"
            target="_blank"
          >
            linkedin.com/in/ayush-kumar
          </a>
        </li>

        <li className={styles.link}>
          <img src={getImageUrl("contact/githubIcon.png")} alt="Github icon" />
          <a href="https://github.com/Ayush-1Kumar" target="_blank">
            github.com/Ayush-1Kumar
          </a>
        </li>
      </ul>
    </footer>
  );
};
