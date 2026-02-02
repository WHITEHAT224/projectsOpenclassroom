import styles from "./page.module.css";
import Tag from "@/components/Tag/Tag";

const technologies = [
  "React",
  "Typescript",
  "Node.js",
  "Next.js",
  "TailwindCSS"
  
]


export default function Home() {
  return (
    <div className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>
          Bonjour, Je suis <span className={styles.highlight}>White Hat</span>
        </h1>
        <p className={styles.heroSubtitle}>Developpeur Web Full Stack</p>
        <p className={styles.heroDescription}>
          Je crée des application Web modernes, performantes accessibles avec
          React , Next.js et Node.js
        </p>

        <div className={styles.heroButtons}>
          <a href="#projects" className={`${styles.btn} ${styles.btnPrimary}`}>
            Voir mes projets
          </a>
          <a href="#contact" className={`${styles.btn} ${styles.btnSecondary}`}>
            Me contacter
          </a>
        </div>
        <div className={styles.tagsContainer}>
           {technologies.map((tech, index)=>(
            <Tag key={index}>{tech}</Tag>
           ))

           }
        </div>
      </div>
    </div>
  );
}
