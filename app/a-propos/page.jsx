import styles from "./page.module.css";

export default function About() {
  return (
    <div className="container">
      <h1 className="title">A propos de moi</h1>

      <div className={styles.contain}>
        <div className={styles.bio}>
          <h2>Qui suis-je ?</h2>
          <p>
            Dévéloppeur web passionné avec 3 ans d'experiences dans la creation
            d'application modernes et performantes. Spécialisé dans l'écosysteme
            react et Next.js
          </p>
          <p>
            J'aime transformer les idées en produits concret qui resolvent des
            vrais problemes utilisateurs.
          </p>
        </div>
        <div className={styles.skills}>
          <h2>Compétences</h2>

          <div className={styles.skillGrid}>
            <div className={styles.skillCategory}>
              <h3>Frontend</h3>
              <ul>
                <li>React & Next.js</li>
                <li>Javascript & ES6+</li>
                <li>HTML5 et CSS3</li>
                <li>Responsive Design</li>
              </ul>
            </div>

            <div className={styles.skillCategory}>
              <h3>Backend</h3>
              <ul>
                <li>Node.js & Express</li>
                <li>API Rest</li>
                <li>Mongodb</li>
                <li>PostgreSql</li>
              </ul>
            </div>
            <div className={styles.skillCategory}>
              <h3>Outils</h3>
              <ul>
                <li>Git & Github</li>
                <li>VS code</li>
                <li>Figma</li>
                <li>Postman</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
