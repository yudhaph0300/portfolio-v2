"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { projects } from "../../../data/projects";

function FeaturedProjectCard({ project, styles }) {
   const cardRef = useRef(null);
   const { scrollYProgress } = useScroll({
      target: cardRef,
      offset: ["start end", "end start"],
   });
   const imageY = useTransform(scrollYProgress, [0, 1], [-72, 72]);

   return (
      <a
         ref={cardRef}
         className={`${styles.projectCard} ${styles[`projectCard${project.accent}`]}`}
         href={`/project/${project.slug}`}
      >
         <div className={styles.projectCardImageWrap}>
            <motion.div className={styles.projectCardImageParallax} style={{ y: imageY }}>
               <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(max-width: 700px) 100vw, 1300px"
                  className={styles.projectCardImage}
               />
            </motion.div>
         </div>
         <div className={styles.projectCardInfo}>
            <div className={styles.projectCardTopline}>
               <span>{project.number}</span>
               <span className={styles.projectCardArrow} aria-hidden="true">
                  ↗
               </span>
            </div>
            <div className={styles.projectCardBody}>
               <h3>{project.title}</h3>
               <p>{project.description}</p>
            </div>
            <div className={styles.projectCardTags}>
               {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
               ))}
            </div>
         </div>
      </a>
   );
}

export default function FeaturedProjectsSection({ styles }) {
   return (
      <section id="featured-projects" className={styles.featuredProjectsSection}>
         <div className={styles.featuredProjectsContent}>
            <div className={styles.featuredProjectsHeading}>
               <div>
                  <h2>Featured Projects</h2>
               </div>
               <p className={styles.featuredProjectsIntro}>
                  Selected works showcasing my approach to modern web development.
               </p>
            </div>

            <div className={styles.featuredProjectsGrid}>
               {projects.map((project) => (
                  <FeaturedProjectCard key={project.title} project={project} styles={styles} />
               ))}
            </div>
         </div>
      </section>
   );
}