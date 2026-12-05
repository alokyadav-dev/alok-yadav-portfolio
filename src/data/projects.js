/**
 * Centralized Project Management File
 * -----------------------------------
 * To add a new project:
 * 1. Place your project screenshot in: public/images/projects/<project-slug>.png (or .jpg / .webp)
 *    Example: public/images/projects/myntra-clone.png
 * 2. Add one object to the `projects` array below using `/images/projects/<project-slug>.png`.
 *    Optional fields (`github`, `live`, `image`, `featured`) are handled gracefully if omitted.
 */
const projects = [
  {
    id: 1,
    name: '🎓 Student Hub',
    description:
      'Student Hub is a modern, responsive student productivity web application designed to simplify academic management. It brings attendance tracking, sessional marks, study progress, and job application deadlines together in one centralized dashboard.',
    image: '/images/projects/Student-hub.png',
    technologies: ['React.js', 'Node.js','Firebase Authentication','Cloud Firestore','Vercel','Git & GitHub'],
    github: 'https://github.com/alokyadav-dev/student-hub',
    live: 'https://student-hub-alokyadav.vercel.app/',
    featured: true,
  },
  {
    id: 2,
    name: 'Youtube-Clone',
    description:
      'A basic YouTube Home Page to master DOM property and CSS property like flexbox ,grid etc.',
    image: '/images/projects/youtube-clone.png',
    technologies: ['HTML', 'CSS', 'JS-(DOM)', 'Flexbox, Grid '],
    github: 'https://github.com/alokyadav-dev/Youtube-Homepage-clone.git',
    live: 'https://alokyadav-dev.github.io/Youtube-Homepage-clone/',
    featured: true,
  },
];

export default projects;
