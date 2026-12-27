// Central place to edit your portfolio text, links, skills, projects, and education.
// Only update the values inside quotes — no need to touch the layout components!

export const profile = {
  initials: 'SS',
  name: 'Sathwik Shetty',
  badge: 'Final-Year AI & ML · Class of 2027',
  role: 'Aspiring Software Engineer | Machine Learning Enthusiast',
  summary:
    'Building reliable full-stack software and applied machine learning systems. Focused on clean architecture, data-driven modeling, and shipping production-ready code.',
  location: 'Bengaluru, India',
  availability: 'Open to SWE & ML Roles',
  graduationYear: '2027',
  cgpa: '7.0',
  email: 'sathwikshetty16@gmail.com',
  githubUrl: 'https://github.com/sathwik-666',
  linkedinUrl: 'https://www.linkedin.com/in/sathvikshetty369/',
  // Path to the actual PDF inside the public/ folder (respects Vite base path on GitHub Pages)
  resumeUrl: `${import.meta.env.BASE_URL}my%20resume.pdf`,
  resumeFileName: 'Sathvik-Shetty-Resume.pdf',
};

export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const about = {
  eyebrow: 'ABOUT ME',
  heading: 'Engineering systems where clean code meets intelligent data.',
  paragraphs: [
    'I am a final-year Artificial Intelligence & Machine Learning undergraduate with a strong foundation in algorithms, object-oriented design, and end-to-end web development. Over the past three years, I have built full-stack web applications and trained machine learning pipelines that turn raw datasets into actionable predictions.',
    'I enjoy working across the stack—from crafting responsive, accessible interfaces with HTML, CSS, and JavaScript to designing Python-backed APIs and evaluating predictive models for real-world latency and accuracy.',
  ],
  highlights: [
    {
      value: '7.0',
      label: 'Current B.E. CGPA (out of 10)',
      accent: 'primary',
      tabular: true,
    },
    {
      value: 'Final Year',
      label: 'B.E. Artificial Intelligence & Machine Learning',
      accent: 'secondary',
      tabular: false,
    },
  ],
};

export const skills = [
  {
    name: 'Python',
    subtitle: 'Primary Language',
    icon: 'code',
    description:
      'Data structures, backend REST services with FastAPI, automation scripts, and scientific computing.',
    accent: 'primary',
  },
  {
    name: 'Machine Learning',
    subtitle: 'PyTorch · Scikit-learn',
    icon: 'neurology',
    description:
      'Supervised & unsupervised modeling, neural network training, model evaluation, and edge inference.',
    accent: 'primary',
  },
  {
    name: 'Data Analytics',
    subtitle: 'Pandas · NumPy · SQL',
    icon: 'analytics',
    description:
      'Exploratory data analysis, feature engineering, statistical testing, and interactive KPI dashboards.',
    accent: 'secondary',
  },
  {
    name: 'JavaScript',
    subtitle: 'ES6+ · Async · Node.js',
    icon: 'javascript',
    description:
      'Interactive client-side state management, REST/WebSocket integrations, and modular web tooling.',
    accent: 'secondary',
  },
  {
    name: 'HTML',
    subtitle: 'Semantic Markup · A11y',
    icon: 'html',
    description:
      'Accessible, SEO-friendly document architecture with ARIA landmarks and clean form semantics.',
    accent: 'primary',
  },
  {
    name: 'CSS',
    subtitle: 'Grid · Flexbox · Tailwind',
    icon: 'css',
    description:
      'Responsive layouts, custom design tokens, glassmorphic surfaces, and hardware-accelerated motion.',
    accent: 'secondary',
  },
];

// Placeholder project slots so no fake projects or achievements are invented.
// Replace these objects with your real projects whenever you are ready!
export const projects = [
  {
    slot: '01',
    status: 'Coming Soon',
    title: 'Project Slot One',
    description:
      'Reserve this card for a real project you have built—describe the problem it solved and your role.',
    tags: ['Python', 'Machine Learning'],
    repoUrl: '',
    demoUrl: '',
    accent: 'primary',
  },
  {
    slot: '02',
    status: 'Coming Soon',
    title: 'Project Slot Two',
    description:
      'Add a web application or software engineering project here, along with its GitHub repository link.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    repoUrl: '',
    demoUrl: '',
    accent: 'secondary',
  },
  {
    slot: '03',
    status: 'Coming Soon',
    title: 'Project Slot Three',
    description:
      'Highlight a data analytics notebook, dashboard, or academic mini-project you want recruiters to see.',
    tags: ['Data Analytics', 'SQL'],
    repoUrl: '',
    demoUrl: '',
    accent: 'primary',
  },
];

export const education = [
  {
    level: 'Final Year Undergraduate',
    badge: 'CGPA 7.0 / 10',
    degree: 'B.E. in Artificial Intelligence & Machine Learning',
    subtitle: 'Bachelor of Engineering · Artificial Intelligence & Machine Learning',
    details:
      'Core coursework: Data Structures & Algorithms, Machine Learning, Database Management Systems, Operating Systems, and Computer Networks.',
  },
  {
    level: 'Higher Secondary',
    badge: '',
    degree: 'Pre-University / Class XII (PCM & CS)',
    subtitle: 'Science & Computer Science Stream',
    details:
      'Focused on Physics, Chemistry, Mathematics, and foundational programming and relational database concepts.',
  },
];
