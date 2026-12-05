import SectionHeading from '../../components/SectionHeading/SectionHeading';
import styles from './Skills.module.css';

export function Skills({ skillGroups }) {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeading
          id="skills-heading"
          eyebrow="02 / Skills"
          title="Technical stack"
        />

        <div className={styles.grid}>
          {skillGroups.map((group) => (
            <article key={group.id} className={styles.card}>
              <header className={styles.cardHeader}>
                <h3 className={styles.category}>{group.category}</h3>
                {group.description && <p className={styles.description}>{group.description}</p>}
              </header>

              <ul className={styles.pillList} aria-label={`${group.category} technologies`}>
                {group.items.map((skill) => (
                  <li key={skill} className={styles.pill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
