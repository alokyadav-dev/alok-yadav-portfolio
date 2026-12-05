import { useState } from 'react';
import { FiArrowRight, FiDownload, FiFileText, FiGithub, FiLinkedin, FiMail, FiUser } from 'react-icons/fi';
import Button from '../../components/Button/Button';
import styles from './Hero.module.css';

const SOCIAL_ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail,
};

export function Hero({ identity, socials }) {
  const [photoError, setPhotoError] = useState(false);
  const hasPhoto = Boolean(identity.profileImage) && !photoError;

  return (
    <section id="top" className={styles.heroSection} aria-labelledby="hero-title">
      <div className="container">
        <div className={styles.heroFrame}>
          <div className={styles.frameTopBar}>
            <span className={styles.roleTag}>
              <span className={styles.statusDot} aria-hidden="true" />
              {identity.role}
            </span>
            <span className={styles.availabilityText}>{identity.availability}</span>
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.content}>
              <p className={styles.nameEyebrow}>Hello, I&apos;m {identity.name}</p>

              <h1 id="hero-title" className={styles.headline}>
                {identity.headlinePrefix}{' '}
                <span className={styles.headlineAccent}>{identity.headlineAccent}</span>{' '}
                {identity.headlineSuffix}
              </h1>

              <p className={styles.intro}>{identity.intro}</p>

              <div className={styles.ctaGroup}>
                <Button href="#projects" variant="primary" size="lg">
                  View Projects
                  <FiArrowRight size={17} aria-hidden="true" />
                </Button>

                <Button
                  href={identity.resumeUrl}
                  target="_blank"
                  variant="secondary"
                  size="lg"
                  title={
                    identity.resumeIsPlaceholder
                      ? 'Opens temporary resume placeholder PDF'
                      : 'Open resume PDF in a new tab'
                  }
                >
                  <FiFileText size={17} aria-hidden="true" />
                  Open Resume
                </Button>

                <Button
                  href={identity.resumeUrl}
                  download={identity.resumeFileName}
                  variant="ghost"
                  size="lg"
                  aria-label="Download resume PDF"
                  title="Download resume PDF"
                >
                  <FiDownload size={17} aria-hidden="true" />
                  <span className={styles.downloadText}>PDF</span>
                </Button>
              </div>

              {identity.resumeIsPlaceholder && (
                <p className="placeholder-note">
                  Resume PDF is a temporary placeholder. Replace <code>public/resume.pdf</code> with your latest PDF.
                </p>
              )}

              <div className={styles.socialRow} aria-label="Professional profiles">
                {socials
                  .filter((social) => social.id !== 'phone')
                  .map((social) => {
                  const Icon = SOCIAL_ICONS[social.id] || FiMail;
                  if (social.url) {
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target={social.id === 'email' ? undefined : '_blank'}
                        rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                        className={styles.socialLink}
                      >
                        <Icon size={16} aria-hidden="true" />
                        <span>{social.label}</span>
                      </a>
                    );
                  }
                  return (
                    <a
                      key={social.id}
                      href="#contact"
                      className={`${styles.socialLink} ${styles.socialPending}`}
                      title={`Add your ${social.label} URL in src/data/portfolio.js`}
                    >
                      <Icon size={16} aria-hidden="true" />
                      <span>{social.label} (pending)</span>
                    </a>
                  );
                })}
              </div>
            </div>

            <aside className={styles.visualCol} aria-label="Developer profile card">
              <div className={styles.portraitFrame}>
                {hasPhoto ? (
                  <img
                    src={identity.profileImage}
                    alt={identity.profileImageAlt}
                    className={styles.portraitImage}
                    onError={() => setPhotoError(true)}
                  />
                ) : (
                  <div className={styles.portraitPlaceholder}>
                    <div className={styles.monogramRing}>
                      <span className={styles.monogram}>AY</span>
                    </div>
                    <div className={styles.placeholderMeta}>
                      <FiUser size={15} aria-hidden="true" />
                      <span>Profile photo optional</span>
                    </div>
                    <p className={styles.placeholderHint}>
                      Add a verified portrait to <code>public/images/profile/</code> or keep this minimal frame.
                    </p>
                  </div>
                )}

                <div className={styles.portraitFooter}>
                  <div>
                    <p className={styles.cardName}>{identity.name}</p>
                    <p className={styles.cardLocation}>{identity.location}</p>
                  </div>
                  <span className={styles.cardStackTag}>{identity.stackBadge || 'MERN · Java DSA'}</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
