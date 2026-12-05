import { useMemo, useState } from 'react';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import styles from './Projects.module.css';

export function Projects({ projects }) {
  const [filter, setFilter] = useState('all');

  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [projects]);

  const hasMixedFeatured =
    sortedProjects.some((p) => p.featured) && sortedProjects.some((p) => !p.featured);

  const visibleProjects =
    filter === 'featured' ? sortedProjects.filter((p) => p.featured) : sortedProjects;

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className={styles.topRow}>
          <SectionHeading
            id="projects-heading"
            eyebrow="03 / Projects"
            title="Selected projects"
            subtitle="Full-stack MERN applications focused on auth, real-time messaging, and CRUD workflows."
          />

          {hasMixedFeatured && (
            <div className={styles.filterGroup} role="group" aria-label="Filter projects">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`${styles.filterBtn} ${filter === 'all' ? styles.filterActive : ''}`}
                aria-pressed={filter === 'all'}
              >
                All ({sortedProjects.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('featured')}
                className={`${styles.filterBtn} ${filter === 'featured' ? styles.filterActive : ''}`}
                aria-pressed={filter === 'featured'}
              >
                Featured
              </button>
            </div>
          )}
        </div>

        <div className={styles.grid}>
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
