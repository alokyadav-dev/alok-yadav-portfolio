import { FiCode, FiLayers, FiServer } from 'react-icons/fi';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import styles from './About.module.css';

const FOCUS_ICONS = [FiLayers, FiServer, FiCode];

export function About({ about }) {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeading
          id="about-heading"
          eyebrow="01 / About"
          title="Engineering focus"
        />

        <div className={styles.layout}>
          <div className={styles.narrativeCard}>
            <div className={styles.paragraphs}>
              {about.paragraphs.map((text, index) => (
                <p key={index} className={styles.paragraph}>
                  {text}
                </p>
              ))}
            </div>
          </div>

          <div className={styles.pillars}>
            {about.focusAreas.map((area, index) => {
              const Icon = FOCUS_ICONS[index % FOCUS_ICONS.length];
              return (
                <article key={area.title} className={styles.pillarCard}>
                  <div className={styles.pillarIcon}>
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className={styles.pillarTitle}>{area.title}</h3>
                    <p className={styles.pillarDescription}>{area.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
