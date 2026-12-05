import styles from './SectionHeading.module.css';

export function SectionHeading({ id, eyebrow, title, subtitle, align = 'left' }) {
  return (
    <header className={`${styles.header} ${styles[align]}`}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </header>
  );
}

export default SectionHeading;
