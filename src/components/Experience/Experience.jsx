import React from "react";

import styles from "./Experience.module.css";
import { getImageUrl } from "../../utils";

export const Experience = () => {
  return (
    <section className={styles.container} id="experience">
      <h2 className={styles.title}>Skills and Achievements</h2>

      <div className={styles.content}>

        {/* SKILLS SECTION */}
        <div className={styles.skills}>
          {[
            { title: "C++", imageSrc: "skills/cpp.png" },
            { title: "React", imageSrc: "skills/react.png" },
            { title: "Node.js", imageSrc: "skills/node.png" },
            { title: "Express", imageSrc: "skills/express.png" },
            { title: "MongoDB", imageSrc: "skills/mongo.png" },
            { title: "JavaScript", imageSrc: "skills/js.png" },
          ].map((skill, id) => (
            <div key={id} className={styles.skill}>
              <div className={styles.skillImageContainer}>
                <img src={getImageUrl(skill.imageSrc)} alt={skill.title} />
              </div>
              <p>{skill.title}</p>
            </div>
          ))}
        </div>

        {/* EXPERIENCE / ACHIEVEMENTS */}
        <ul className={styles.history}>

          <li className={styles.historyItem}>
            <img
              src={getImageUrl("skills/leetcode.png")}
              alt="LeetCode Logo"
            />
            <div className={styles.historyItemDetails}>
              <h3>Competitive Programming — LeetCode</h3>
              <p>2022 – Present</p>
              <ul>
                <li>Knight rank with max rating 1914</li>
                <li>Global Rank 178 in LeetCode BiWeekly 150</li>
                <li>Solved 1000+ problems across DSA platforms</li>
              </ul>
            </div>
          </li>

          <li className={styles.historyItem}>
            <img
              src={getImageUrl("skills/codechef.jpeg")}
              alt="CodeChef Logo"
            />
            <div className={styles.historyItemDetails}>
              <h3>Competitive Programming — CodeChef</h3>
              <p>2021 – Present</p>
              <ul>
                <li>3★ rated with max rating 1758</li>
                <li>Global Rank 369 in CodeChef Starters 188</li>
              </ul>
            </div>
          </li>

          <li className={styles.historyItem}>
            <img
              src={getImageUrl("skills/codeforces.png")}
              alt="Codeforces Logo"
            />
            <div className={styles.historyItemDetails}>
              <h3>Competitive Programming — Codeforces</h3>
              <p>2021 – Present</p>
              <ul>
                <li>Max rating 1365</li>
                <li>Top 24 in AlgoUniversity Graph Contest</li>
              </ul>
            </div>
          </li>

          <li className={styles.historyItem}>
            <img
              src={getImageUrl("skills/ntse.png")}
              alt="NTSE Logo"
            />
            <div className={styles.historyItemDetails}>
              <h3>NTSE Scholar</h3>
              <p>2019</p>
              <ul>
                <li>Qualified prestigious National Talent Search Examination (NTSE)</li>
              </ul>
            </div>
          </li>

          <li className={styles.historyItem}>
            <img
              src={getImageUrl("skills/aviskar.jpg")}
              alt="Event Logo"
            />
            <div className={styles.historyItemDetails}>
              <h3>Events & Participation</h3>
              <p>2023 – Present</p>
              <ul>
                <li>Participated in CodeSangam hackathon</li>
                <li>Participated in Avishkar Web Development event</li>
                <li>Top 10 in MathRush (Avishkar 2024)</li>
                <li>6th place in DevOrDie (Avishkar 2024)</li>
              </ul>
            </div>
          </li>

        </ul>
      </div>
    </section>
  );
};
