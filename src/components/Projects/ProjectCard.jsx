import React from "react";

import styles from "./ProjectCard.module.css";
import { getImageUrl } from "../../utils";

export const ProjectCard = ({ project }) => {
  const { title, imageSrc, description, skills, demo, source } = project;

  return (
    <div className={styles.container}>
      
      {/* Project Image */}
      <div className={styles.imageWrapper}>
        <img
          src={getImageUrl(imageSrc)}
          alt={`${title} project preview`}
          className={styles.image}
        />
      </div>

      {/* Title */}
      <h3 className={styles.title}>{title}</h3>

      {/* Description */}
      <p className={styles.description}>{description}</p>

      {/* Skills */}
      <ul className={styles.skills}>
        {skills.map((skill, index) => (
          <li key={index} className={styles.skill}>
            {skill}
          </li>
        ))}
      </ul>

      {/* Buttons */}
      <div className={styles.links}>
        {demo && (
          <a href={demo} target="_blank" rel="noopener noreferrer" className={styles.demoBtn}>
            Demo
          </a>
        )}
        {source && (
          <a href={source} target="_blank" rel="noopener noreferrer" className={styles.sourceBtn}>
            Code
          </a>
        )}
      </div>
    </div>
  );
};
