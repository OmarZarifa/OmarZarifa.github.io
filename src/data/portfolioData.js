/**
 * Central portfolio content and configuration.
 * Update personal details, projects, publications, skills, hobbies, or links here —
 * components read directly from this file so you rarely need to touch JSX.
 */

export const siteConfig = {
  name: 'Omar Zarifa',
  shortMark: 'OZ',
  role: 'Software Developer & Welfare Tech Specialist',
  location: 'Lund, Sweden',
  githubUrl: 'https://github.com/OmarZarifa',
  linkedinUrl: 'https://www.linkedin.com/in/omar-zarifa-36b061ab',
  copyrightYear: 2027,
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'hobbies', label: 'Hobbies' },
  { id: 'story', label: 'Story' },
  { id: 'contact', label: 'Contact' },
];

export const heroData = {
  eyebrow: 'Lund, Sweden · Software & Welfare Tech',
  name: 'Omar Zarifa',
  title: 'Software Developer & Healthcare IT Specialist',
  intro:
    'I build reliable web, mobile, and IoT software with Kotlin, React, .NET, and Python — backed by eight years of hands-on experience supporting digital care tools and safety alarm systems in Swedish municipal healthcare.',
  primaryCta: { label: 'View Projects', href: '#projects' },
  secondaryCta: { label: 'Get in Touch', href: '#contact' },
  portrait: '/omar-portrait.jpg',
  portraitAlt: 'Omar Zarifa',
  highlights: [
    { label: 'Focus', value: 'Full-Stack, Mobile & IoT' },
    { label: 'Domain', value: 'Healthcare & Public Systems' },
    { label: 'Research', value: 'Published in Computers & Security' },
  ],
};

export const aboutData = {
  index: '01',
  title: 'About Me',
  subtitle: 'Where software engineering meets everyday reliability.',
  paragraphs: [
    "I'm a software developer based in Lund with a Bachelor of Science in Computer Science from Kristianstad University (2025) and more than eight years of frontline experience as a licensed nurse assistant (undersköterska), IT representative, and alarm systems coordinator at Lunds kommun.",
    'Working directly with staff and residents taught me how technology behaves outside a slide deck: systems need to be clear, dependable, secure, and easy for tired hands to trust. That perspective shapes how I approach backend APIs, Android apps, and web interfaces.',
    'Most recently, I built a Freja OrgID authentication integration in Kotlin and React at Sigma Technology Embedded Network (also co-authoring a peer-reviewed paper in Computers & Security), and developed TryggaCampus with Lotusmodellen — a mobile app focused on student health and addiction support.',
    "I'm currently looking for opportunities where I can grow as a software developer — especially in teams working on practical web/mobile products, system integration, embedded or IoT workflows, or digital health and public-sector tools.",
  ],
};

export const experienceData = [
  {
    role: 'Software Developer',
    company: 'Sigma Technology Embedded Network',
    location: 'Malmö',
    period: 'Jan 2025 – Jun 2025',
    summary:
      'Built a Kotlin backend and React frontend to integrate Freja OrgID authentication into e-Services, delivering a multi-organization QR login flow with token-based access and REST APIs.',
    stack: ['Kotlin', 'React', 'REST APIs', 'Authentication'],
  },
  {
    role: 'Android Developer',
    company: 'Lotusmodellen',
    location: 'Kristianstad',
    period: 'Sep 2024 – Nov 2024',
    summary:
      'Designed and developed TryggaCampus, an Android app addressing student health and addiction support using Kotlin, Jetpack Compose, and Firebase.',
    stack: ['Kotlin', 'Jetpack Compose', 'Firebase'],
  },
  {
    role: 'Technical Coach, IT & Alarm Representative',
    company: 'Lunds kommun',
    location: 'Lund',
    period: 'Jun 2018 – Present',
    summary:
      'Provide on-site IT support, staff training, and troubleshooting for care platforms (Epsilon, Appva, LiveCare, Alfa Care). Configure, monitor, and coordinate safety alarm systems with external vendors alongside clinical care and weekend coordination.',
    stack: ['Epsilon', 'Appva', 'LiveCare', 'Alarm Systems'],
  },
];

export const educationData = [
  {
    degree: 'B.Sc. in Computer Science (Kandidatexamen, 180 hp)',
    school: 'Kristianstad University',
    period: '2022 – 2025',
    detail:
      'System development, computer security, databases, data communication, machine learning, full-stack & mobile development.',
  },
  {
    degree: 'German Language Studies (A1–A2, 15 hp)',
    school: 'University of Gothenburg',
    period: '2025 – 2026',
    detail: 'Pass with Distinction (VG).',
  },
  {
    degree: 'Diploma in Healthcare & Social Care',
    school: 'Komvux Lund',
    period: '2017 – 2018',
    detail: 'Protected professional title: Undersköterska (Socialstyrelsen).',
  },
];

export const publicationsData = [
  {
    title:
      'A provider-agnostic security framework for PKI-based electronic identity systems: A Swedish case study',
    authorsBefore: 'Qinghua Wang, ',
    authorHighlight: 'Omar Zarifa',
    authorsAfter: ', and Nedim Kanat',
    year: '2026',
    venue: 'Computers & Security, Vol. 168, 104936',
    doi: '10.1016/j.cose.2026.104936',
    url: 'https://doi.org/10.1016/j.cose.2026.104936',
  },
];

export const languagesData = [
  { name: 'Swedish', level: 'Professional' },
  { name: 'English', level: 'Professional' },
  { name: 'Arabic', level: 'Native' },
  { name: 'German', level: 'Basic (A2)' },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    description: 'Core languages used across coursework, client work, and personal projects.',
    items: ['Kotlin', 'Java', 'Python', 'TypeScript', 'JavaScript', 'C#', 'Dart'],
  },
  {
    id: 'frontend-mobile',
    title: 'Frontend & Mobile',
    icon: 'Smartphone',
    description: 'Responsive web interfaces and cross-platform or native mobile experiences.',
    items: ['React', 'Flutter', 'Jetpack Compose', 'HTML & CSS', 'Tailwind CSS', 'Figma'],
  },
  {
    id: 'backend-data',
    title: 'Backend & Databases',
    icon: 'Database',
    description: 'API design, authentication flows, and relational, local, or document storage.',
    items: ['Node.js', 'Spring Boot', '.NET', 'REST APIs', 'MySQL', 'SQLite', 'MongoDB', 'Firebase'],
  },
  {
    id: 'systems-welfare',
    title: 'Systems, DevOps & Welfare Tech',
    icon: 'Server',
    description: 'Linux environments, CI/CD delivery workflows, and municipal care platforms.',
    items: [
      'Linux',
      'Docker',
      'CI/CD',
      'Git & GitHub',
      'Agile (Scrum)',
      'JIRA',
      'Unit Testing',
      'Epsilon / Appva / LiveCare',
      'Alarm Systems',
    ],
  },
];

export const projectCategories = ['All', 'Full-Stack & IoT', 'Mobile', 'Data & ML'];

export const projectsData = [
  {
    id: 'lifehub',
    title: 'LifeHub',
    subtitle: 'Voice-First Personal Memory & Organizer',
    period: '2025 – 2026',
    category: 'Mobile',
    featured: true,
    image: '/projects/lifehub.jpg',
    imageAlt: 'Real screenshots from the LifeHub mobile app: voice capture, review, categories, and biometric vault',
    description:
      'Local-first Android organizer supporting Arabic, English, and Swedish voice capture with a review step before saving, document/photo attachments, exact reminders, and a biometric-protected private vault backed by SQLite.',
    tech: ['Flutter', 'Dart', 'Kotlin', 'SQLite', 'Cloudflare Workers'],
    githubUrl: 'https://github.com/OmarZarifa/life-hub',
    liveUrl: '', // Add a live demo URL here when available
  },
  {
    id: 'homesync',
    title: 'HomeSync',
    subtitle: 'Smart Home Management Platform',
    period: 'Jan 2025 – Jun 2025',
    category: 'Full-Stack & IoT',
    featured: true,
    image: '/projects/homesync.jpg',
    imageAlt: 'Preview interface of the HomeSync smart home management dashboard',
    description:
      'Web and mobile features backed by authenticated APIs for real-time home device monitoring. Built, containerized, and tested in a Linux environment using Docker and MySQL.',
    tech: ['React', 'TypeScript', 'Python', 'Docker', 'MySQL', 'Linux'],
    githubUrl: 'https://github.com/OmarZarifa/smart-home-web',
    liveUrl: '',
  },
  {
    id: 'tryggacampus',
    title: 'TryggaCampus',
    subtitle: 'Student Health & Support Android App',
    period: 'Sep 2024 – Nov 2024',
    category: 'Mobile',
    featured: true,
    image: '/projects/tryggacampus.jpg',
    imageAlt: 'Preview screens of the TryggaCampus student wellness Android application',
    description:
      'Developed for Lotusmodellen to address healthcare and addiction challenges among university students. Focused on approachable mobile UX, clear resources, and Firebase integration.',
    tech: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Linux'],
    githubUrl: 'https://github.com/OmarZarifa/Trygga-Kampus',
    liveUrl: '',
  },
  {
    id: 'cloud-latency',
    title: 'Cloud Latency Prediction',
    subtitle: 'Machine Learning Performance Analysis',
    period: 'Sep 2024 – Nov 2024',
    category: 'Data & ML',
    featured: false,
    image: '/projects/cloud-latency.jpg',
    imageAlt: 'Data visualization charts from the Cloud Latency Prediction project',
    description:
      'Processed and modeled over 400,000 performance records across AWS, Azure, Google Cloud, and IBM to explore latency trends and predictive signals locally on Linux.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Jupyter'],
    githubUrl: 'https://github.com/OmarZarifa/machine-learning-project',
    liveUrl: '',
  },
  {
    id: 'homelens',
    title: 'HomeLens',
    subtitle: 'Lossless Self-Hosted Photo Capture',
    period: '2025 – 2026',
    category: 'Mobile',
    featured: false,
    image: '/projects/homelens.jpg',
    imageAlt: 'Preview interface of the HomeLens self-hosted photo gallery',
    description:
      'Android camera and photo-sync application that sends lossless captures straight to a personal home server with family accounts and category-based organization.',
    tech: ['Kotlin', 'Android', 'Self-Hosting'],
    githubUrl: 'https://github.com/OmarZarifa/homelens',
    liveUrl: '',
  },
];

// Customize freely anytime.
export const hobbiesData = [
  {
    id: 'homelab',
    name: 'Home Lab & Self-Hosting',
    icon: 'HardDrive',
    description:
      'Running small Linux services and Docker containers at home, keeping personal photos and tools under local control.',
  },
  {
    id: 'languages',
    name: 'Learning Languages',
    icon: 'Languages',
    description:
      'Already fluent in Arabic, Swedish, and English, and recently completed university courses in German (A1–A2).',
  },
  {
    id: 'side-tools',
    name: 'Practical Side Tools',
    icon: 'Wrench',
    description:
      'Building small everyday utilities — from commit exporters to finance and life-tracking apps — whenever a repetitive task gets annoying.',
  },
  {
    id: 'outdoors',
    name: 'Walks & Good Coffee',
    icon: 'Coffee',
    description:
      'Stepping away from screens for fresh air around Skåne, a quiet café, and time with family and friends.',
  },
];

export const storyData = {
  index: '05',
  title: 'My Story',
  subtitle: 'How healthcare, curiosity, and three years of computer science came together.',
  chapters: [
    {
      id: 'healthcare',
      step: '01',
      period: '2017 – 2018',
      label: 'Healthcare Roots',
      title: 'Starting as a Nurse Assistant',
      location: 'Komvux Lund · Lunds kommun',
      icon: 'HeartHandshake',
      accent: 'emerald',
      summary:
        'My career began in healthcare as a licensed nurse assistant (undersköterska). Working closely with residents and colleagues taught me what real-world reliability looks like — staying calm under pressure, listening carefully, and caring about the people behind every task.',
      takeaways: ['Patient Care', 'Team Coordination', 'Reliability'],
      highlight: 'Protected title: Undersköterska',
    },
    {
      id: 'it-spark',
      step: '02',
      period: '2018 – Present',
      label: 'The Digital Spark',
      title: 'Discovering IT, Digital Tools & Safety Alarms',
      location: 'IT-ombud & Larmombud · Lunds kommun',
      icon: 'Cpu',
      accent: 'sky',
      summary:
        'Over time, I became the person colleagues turned to when digital systems or safety alarms had issues. Stepping into the IT representative and alarm coordinator role — working with Epsilon, Appva, LiveCare, Alfa Care, and external vendors — sparked my passion for building better technology.',
      takeaways: ['Epsilon & Appva', 'LiveCare & Alfa Care', 'Alarm Systems'],
      highlight: '8+ years bridging staff & technology',
    },
    {
      id: 'university',
      step: '03',
      period: '2022 – 2025',
      label: 'University',
      title: 'Three Years of Computer Science',
      location: 'Kristianstad University · 180 hp',
      icon: 'GraduationCap',
      accent: 'amber',
      summary:
        'I turned that curiosity into formal engineering training with a three-year Bachelor of Science in Computer Science. From Java and data structures to React, Kotlin, databases, computer security, and machine learning, every course brought the systems I wanted to build into focus.',
      takeaways: ['Java & Kotlin', 'React & TypeScript', 'Security & ML'],
      highlight: 'B.Sc. Computer Science (180 credits)',
    },
    {
      id: 'developer',
      step: '04',
      period: '2024 – 2026',
      label: 'Software Dev',
      title: 'Shipping Real Software & Research',
      location: 'Lotusmodellen · Sigma Technology',
      icon: 'Code2',
      accent: 'sky',
      summary:
        'I built TryggaCampus in Kotlin and Jetpack Compose for student health, integrated Freja OrgID e-service authentication with Kotlin and React at Sigma Technology, and co-authored a peer-reviewed paper in Computers & Security (2026).',
      takeaways: ['Freja OrgID', 'TryggaCampus', 'Computers & Security'],
      highlight: 'Published research · 2026',
    },
    {
      id: 'combination',
      step: '05',
      period: 'Today',
      label: 'Both Worlds',
      title: 'Healthcare Insight Meets Modern Software',
      location: 'Software Developer · Welfare Tech',
      icon: 'Layers',
      accent: 'dual',
      summary:
        'Today I bring both worlds together — understanding how people actually use systems on busy shifts, while engineering clean, secure web, mobile, and IoT software like LifeHub, HomeSync, and HomeLens.',
      takeaways: ['Full-Stack & Mobile', 'Welfare Tech', 'Human-Centered Design'],
      highlight: 'Ready for the next chapter',
    },
  ],
};

export const contactData = {
  index: '06',
  title: 'Contact',
  subtitle: 'Send me a message directly — no need to copy an email address.',
  description:
    'Whether it is about a software engineering role, a mobile or web project, or welfare technology, drop a note below and it will go straight to my inbox.',
  /**
   * Free static form endpoint via FormSubmit (no backend needed).
   * After submitting the first test message, check your email and click "Activate Form".
   * FormSubmit will also send you a random token string — you can replace your email in
   * this URL with that token later so the email is not even in the source code.
   */
  formEndpoint: 'https://formsubmit.co/ajax/omarzarifa1@gmail.com',
  links: [
    {
      label: 'GitHub',
      handle: '@OmarZarifa',
      href: 'https://github.com/OmarZarifa',
      icon: 'Github',
    },
    {
      label: 'LinkedIn',
      handle: 'omar-zarifa',
      href: 'https://www.linkedin.com/in/omar-zarifa-36b061ab',
      icon: 'Linkedin',
    },
  ],
};
