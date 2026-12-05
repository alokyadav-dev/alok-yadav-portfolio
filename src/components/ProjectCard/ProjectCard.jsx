import { useState } from 'react';
import { FiExternalLink, FiFolder, FiGithub } from 'react-icons/fi';
import Button from '../Button/Button';
import styles from './ProjectCard.module.css';

export function ProjectCard({ project }) {
  const [imageError, setImageError] = useState(false);

  const projectName = project.name || project.title || 'Untitled Project';
  const description = project.description || '';
  const image = project.image || '';
  const technologies = Array.isArray(project.technologies) ? project.technologies : [];
  const liveUrl = project.live || project.liveUrl || '';
  const githubUrl = project.github || project.githubUrl || '';
  const featured = Boolean(project.featured);

  const hasValidImage = Boolean(image) && !imageError;
  const hasAnyLink = Boolean(liveUrl || githubUrl);

  return (
    <article className={styles.card}>
      <div className={styles.mediaWrapper}>
        {hasValidImage ? (
          <img
            src={image}
            alt={`${projectName} preview`}
            className={styles.image}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className={styles.imageFallback} aria-label={`${projectName} preview unavailable`}>
            <FiFolder size={28} aria-hidden="true" />
            <span>No preview image</span>
          </div>
        )}

        {featured && (
          <div className={styles.badges}>
            <span className={styles.featuredBadge}>Featured</span>
          </div>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{projectName}</h3>
        {description && <p className={styles.description}>{description}</p>}

        {technologies.length > 0 && (
          <ul className={styles.techList} aria-label={`Technologies used in ${projectName}`}>
            {technologies.map((tech) => (
              <li key={tech} className={styles.techTag}>
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className={styles.links}>
          {liveUrl && (
            <Button href={liveUrl} target="_blank" variant="primary" size="sm">
              <FiExternalLink size={15} aria-hidden="true" />
              Live Demo
            </Button>
          )}

          {githubUrl && (
            <Button href={githubUrl} target="_blank" variant="secondary" size="sm">
              <FiGithub size={15} aria-hidden="true" />
              GitHub
            </Button>
          )}

          {!hasAnyLink && (
            <span className={styles.pendingNote}>Source &amp; live links coming soon</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
