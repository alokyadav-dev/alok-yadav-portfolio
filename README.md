# Alok Yadav — Developer Portfolio

Responsive single-page Full-Stack Developer portfolio built with React, Vite, and CSS Modules.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Adding a New Project

All projects are managed centrally in [`src/data/projects.js`](src/data/projects.js).

1. Save your project screenshot inside `public/images/projects/` using lowercase `kebab-case` naming (e.g., `public/images/projects/myntra-clone.png`).
2. Add a new object to `src/data/projects.js`:

```js
{
  id: 4,
  name: 'Myntra Clone',
  description: 'Full-stack e-commerce application.',
  image: '/images/projects/myntra-clone.png',
  technologies: ['React.js', 'Node.js', 'MongoDB'],
  github: 'https://github.com/alokyadav-dev/myntra-clone',
  live: 'https://myntra-clone.vercel.app',
  featured: true,
}
```

Missing optional fields (`live`, `github`, `image`) are handled gracefully without broken links or images.

## Updating Other Content

- **Profile, Bio, Socials, Education, Contact:** edit `src/data/portfolio.js`
- **Skills:** edit `src/data/skills.js`
- **Resume:** replace `public/resume.pdf`
- **Profile Photo:** replace `public/images/profile/alok-yadav.jpg`
