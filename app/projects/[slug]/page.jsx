import styles from "./page.module.css";
import projectsData from "@/data/projects.json";
import { notFound } from "next/navigation";
import Image from "next/image";



export default async function ProjectDetails({ params }) {
  const { slug } = await params;

   const project = projectsData.find((project) => project.slug === slug);


  if (!project) {
    notFound();
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.description}>{project.description}</p>
      </div>

      <div className={styles.content}>
        <div className={styles.imageWrapper}>
          <div className={styles.imagePlaceholder}>
           <Image src={project.image} alt={project.title} width={800} height={500} preload={true} className={styles.image} />
            
            
            </div>
          <div className={styles.details}>
            <h2>Technologies utilisées</h2>
            <div className={styles.technologies}>
              {project.tags.map((tech, index) => (
                <span key={index} className={styles.tech}>
                  {tech}
                </span>
              ))}
            </div>
            <div className={styles.links}>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Voir le code →
              </a>

              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.link} ${styles.linkPrimary}`}
              >
                Voir le demo →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// //Cette fonction gén_re toute les pages statiques au build
export function generateStaticParams(){
  return projectsData.map((project)=>({
    slug: project.slug,
  }))
}
