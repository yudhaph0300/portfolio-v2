import Image from "next/image";
import Link from "next/link";
import PillNav from "../../reusable/PillNav/PillNav";
import ParallaxImage from "../../reusable/ParallaxImage/ParallaxImage";
import FooterSection from "../../reusable/FooterSection/FooterSection";
import styles from "./ProjectsPage.module.css";
import { projects } from "../../../data/projects";

function ProjectCard({ project }) {
   return (
      <Link href={`/project/${project.slug}`} className={`${styles.projectCard} ${styles[project.accent]}`}>
         <div className={styles.imageWrap}>
            <ParallaxImage
               src={project.image}
               alt={`${project.title} project preview`}
               sizes="(max-width: 760px) 100vw, 50vw"
               className={styles.image}
               imageClassName={styles.imageContent}
            />
         </div>
         <div className={styles.cardOverlay} />
         <div className={styles.cardContent}>
            <div className={styles.cardTopline}>
               <span>{project.number}</span>
               <span className={styles.cardType}>{project.type}</span>
            </div>
            <div className={styles.cardDetails}>
               <h2>{project.title}</h2>
               <p>{project.description}</p>
               <ul className={styles.tags} aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                     <li key={tag}>{tag}</li>
                  ))}
               </ul>
            </div>
         </div>
      </Link>
   );
}

export default function ProjectsPage() {
   return (
      <main className={styles.page}>
         <PillNav activeHref="/project" />
         <section className={styles.intro}>
            <div className={styles.introTopline}>
               <span>Selected work</span>
               <span>2022 — 2026</span>
            </div>
            <div className={styles.introBody}>
               <h1>Turning <em>Ideas</em> <br />Into Functional & Engaging <br />Web Experiences</h1>
               <p>
                  A collection of digital products built with thoughtful interfaces, purposeful motion, and practical systems behind them.
               </p>
            </div>
         </section>
         <section className={styles.projects} aria-label="Selected projects">
            <div className={styles.sectionHeading}>
               <span>{String(projects.length).padStart(2, "0")} projects</span>
               <span>Web Development</span>
            </div>
            <div className={styles.grid}>
               {projects.map((project) => (
                  <ProjectCard key={project.title} project={project} />
               ))}
            </div>
         </section>
         <FooterSection />
      </main>
   );
}
