import { FiAward, FiExternalLink } from 'react-icons/fi';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import styles from './Certifications.module.css';

export function Certifications({ certifications }) {
  if (!certifications || certifications.length === 0) {
    return null;
  }

  return (
    <section id="certifications" className="section" aria-labelledby="certifications-heading">
      <div className="container">
        <SectionHeading
          id="certifications-heading"
          eyebrow="05 / Certifications"
          title="Certifications & achievements"
          subtitle="Verified credentials only. Empty the certifications array in src/data/portfolio.js to hide this section automatically."
        />

        <div className={styles.grid}>
          {certifications.map((cert) => (
            <article key={cert.id} className={styles.card}>
              <div className={styles.top}>
                <div className={styles.icon}>
                  <FiAward size={18} aria-hidden="true" />
                </div>
                {cert.isPlaceholder && (
                  <span className="placeholder-note">Placeholder</span>
                )}
              </div>

              <h3 className={styles.title}>{cert.title}</h3>
              <p className={styles.issuer}>
                {cert.issuer} &middot; <span className={styles.date}>{cert.date}</span>
              </p>

              <div className={styles.footer}>
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.verifyLink}
                  >
                    <span>Verify credential</span>
                    <FiExternalLink size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <span className={styles.pending}>Credential link pending</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
