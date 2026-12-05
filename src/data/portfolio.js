export const portfolioData = {
  identity: {
    name: 'Alok Yadav',
    wordmark: 'alok.dev',
    role: 'Full-Stack Developer',
    location: 'Lucknow, India',
    availability: 'B.Tech (CSE) · Full Stack & Java DSA',
    stackBadge: 'MERN · Java DSA',
    headlinePrefix: 'Building scalable',
    headlineAccent: 'MERN stack web applications',
    headlineSuffix: 'backed by strong DSA.',
    intro:
      'B.Tech (CSE) student building full-stack MERN applications and solving algorithmic problems in Java.',
    profileImage: '/images/profile/alok-yadav.jpg',
    profileImageAlt: 'Alok Yadav — Full-Stack Developer portrait',
    resumeUrl: '/Resume-Alok.pdf',
    resumeFileName: 'Alok-Yadav-Resume.pdf',
  },

  navigation: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/alokyadav-dev',
      handle: 'github.com/alokyadav-dev',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/alokyadav-dev',
      handle: 'linkedin.com/in/alokyadav-dev',
    },
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:alokyadava087@gmail.com',
      handle: 'alokyadava087@gmail.com',
    },
    {
      id: 'phone',
      label: 'Phone',
      url: 'tel:+919026386050',
      handle: '+91-9026386050',
    },
  ],

  about: {
    paragraphs: [
      'Computer Science student at SRIMT with a Diploma in CSE and hands-on experience building end-to-end MERN applications. Focused on clean React architectures, structured REST APIs, and consistent problem solving in Java.',
    ],
    focusAreas: [
      {
        title: 'MERN Stack Engineering',
        description: 'React.js, Redux, Node.js, Express.js, and MongoDB / Mongoose.',
      },
      {
        title: 'Data Structures & Algorithms',
        description: 'Problem solving in Java across Arrays, Trees, Graphs, and DP.',
      },
      {
        title: 'Responsive UI & Real-Time Apps',
        description: 'Clean interfaces with Tailwind CSS, Bootstrap, and Socket.io.',
      },
    ],
  },

  education: [
    {
      id: 'btech-cse',
      degree: 'B.Tech — Computer Science & Engineering (Lateral Entry)',
      institution: 'SRIMT',
      period: '2025 – 2028 (Present)',
      location: 'India',
      highlights: ['Current SGPA: 7.8'],
    },
    {
      id: 'diploma-cse',
      degree: 'Diploma — Computer Science & Engineering',
      institution: 'Completed 3-Year Technical Diploma',
      period: '2022 – 2025',
      location: 'India',
      highlights: ['Percentage: 70%'],
    },
  ],

  // Add verified certifications here; leave empty ([]) to hide the section automatically.
  certifications: [],

  contact: {
    heading: "Let's connect",
    description:
      'Open to full-stack internships, developer roles, and technical collaborations.',
    email: 'alokyadava087@gmail.com',
  },
};

export default portfolioData;
