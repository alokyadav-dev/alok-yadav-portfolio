import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import styles from './Footer.module.css';

const SOCIAL_ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail,
};

export function Footer({ name, role, navItems, socials = [] }) {
  const year = new Date().getFullYear();
  const footerSocials = socials.filter((item) => item.id !== 'phone' && Boolean(item.url));

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.identity}>
          <p className={styles.name}>{name}</p>
          <p className={styles.meta}>
            {role} &middot; &copy; {year}
          </p>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={styles.link}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.rightGroup}>
          {footerSocials.length > 0 && (
            <div className={styles.socialLinks} aria-label="Social links">
              {footerSocials.map((item) => {
                const Icon = SOCIAL_ICONS[item.id] || FiMail;
                const isExternal = item.id !== 'email';
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={styles.socialBtn}
                    aria-label={item.label}
                    title={item.handle || item.label}
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          )}

          <a href="#top" className={styles.topLink} aria-label="Scroll back to top">
            <span>Top</span>
            <FiArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
