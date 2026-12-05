import { FiBookOpen, FiCalendar, FiMapPin } from 'react-icons/fi';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import styles from './Education.module.css';

export function Education({ education }) {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeading
          id="education-heading"
          eyebrow="04 / Education"
          title="Academic background"
        />

        <div className={styles.list}>
          {education.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.iconBox}>
                <FiBookOpen size={20} aria-hidden="true" />
              </div>

              <div className={styles.content}>
                <div className={styles.headerRow}>
                  <div>
                    <h3 className={styles.degree}>{item.degree}</h3>
                    <p className={styles.institution}>{item.institution}</p>
                  </div>

                  {item.isPlaceholder && (
                    <span className="placeholder-note">Placeholder — verify details</span>
                  )}
                </div>

                <div className={styles.metaRow}>
                  <span className={styles.metaItem}>
                    <FiCalendar size={14} aria-hidden="true" />
                    {item.period}
                  </span>
                  {item.location && (
                    <span className={styles.metaItem}>
                      <FiMapPin size={14} aria-hidden="true" />
                      {item.location}
                    </span>
                  )}
                </div>

                {item.highlights?.length > 0 && (
                  <ul className={styles.highlights}>
                    {item.highlights.map((note, idx) => (
                      <li key={idx} className={styles.highlightItem}>
                        {note}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
