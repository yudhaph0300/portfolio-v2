import Link from "next/link";
import FooterSection from "../../../components/reusable/FooterSection/FooterSection";
import { notFound } from "next/navigation";
import ParallaxImage from "../../../components/reusable/ParallaxImage/ParallaxImage";
import PillNav from "../../../components/reusable/PillNav/PillNav";
import { projects } from "../../../data/projects";
import styles from "./page.module.css";

export function generateStaticParams() {
   return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectDetailPage({ params }) {
   const { slug } = await params;
   const project = projects.find((item) => item.slug === slug);

   if (!project) {
      notFound();
   }

   return (
      <main className={`${styles.page} ${styles[project.accent]}`}>
         <PillNav activeHref="/project" />
         <section className={styles.hero}>
            <div className={styles.heroTopline}>
               <Link href="/project">Back to projects</Link>
               <span>{project.number} / {String(projects.length).padStart(2, "0")}</span>
            </div>
            <div className={styles.heroCopy}>
               <p>{project.type}</p>
               <h1>{project.title}</h1>
            </div>
            <div className={styles.heroImage}>
               <ParallaxImage
                  src={project.image}
                  alt={`${project.title} project preview`}
                  priority
                  sizes="(max-width: 760px) 100vw, 86vw"
                  className={styles.parallaxImage}
               />
            </div>
         </section>
         <section className={styles.info}>
            <div className={styles.infoIntro}>
               <p className={styles.kicker}>Project overview</p>
               <div className={styles.description}>
                  {project.overview.map((paragraph) => (
                     <p key={paragraph}>{paragraph}</p>
                  ))}
               </div>
               {project.website && (
                  <a className={styles.visitWebsite} href={project.website} target="_blank" rel="noreferrer">
                     Visit website <span aria-hidden="true">↗</span>
                  </a>
               )}
            </div>
            <dl className={styles.meta}>
               {project.role && (
                  <div>
                     <dt>Role</dt>
                     <dd>{project.role}</dd>
                  </div>
               )}
               {project.year && (
                  <div>
                     <dt>Year</dt>
                     <dd>{project.year}</dd>
                  </div>
               )}
               <div>
                  <dt>Stack</dt>
                  <dd>{project.stack.join(" / ")}</dd>
               </div>
            </dl>
         </section>
         <FooterSection />
      </main>
   );
}
