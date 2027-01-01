/**
 * Central portfolio content and configuration.
 * Update personal details, projects, publications, skills, hobbies, or links here.
 * Components read directly from this file so you rarely need to touch JSX.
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
    'I have a B.Sc. in Computer Science and experience in Kotlin, Java, React, .NET, and Python. Alongside software development, I have worked over eight years in municipal healthcare in Lund supporting digital care tools and safety alarm systems.',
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
  subtitle: 'Combining software development with practical healthcare IT experience.',
  paragraphs: [
    'I am a software developer based in Lund with a Bachelor of Science in Computer Science (Kandidatexamen, 180 hp) from Kristianstad University. During my degree I took six Java courses totaling 52.5 credits, covering object-oriented programming, backend and full-stack development, agile methods, and software engineering, along with frontend courses in React and TypeScript.',
    'Since June 2018 I have worked at Lunds kommun as a licensed nurse assistant (undersköterska), IT representative, and alarm coordinator. In that role I support colleagues in systems like Epsilon, Appva, LiveCare, and Alfa Care, handle safety alarm configuration and troubleshooting with external vendors, and step in as weekend coordinator when needed.',
    'In 2025 I completed my thesis project at Sigma Technology Embedded Network in Malmö, building a Kotlin backend and React frontend to integrate Freja OrgID QR login into multi-organization e-services. That work also led to a peer-reviewed publication in Computers & Security (2026). Earlier, I built the Android app TryggaCampus for Lotusmodellen using Kotlin, Jetpack Compose, and Firebase.',
    'I enjoy building clear, dependable web, mobile, and IoT software. I am looking for a team where I can keep growing as a developer, especially around backend or full-stack systems, integrations, and digital health or public-sector tools.',
  ],
};

export const experienceData = [
  {
    role: 'Software Developer',
    company: 'Sigma Technology Embedded Network',
    location: 'Malmö',
    period: 'Jan 2025 - Jun 2025',
    summary:
      'Built a Kotlin backend and React frontend to integrate Freja OrgID authentication into e-services, delivering a multi-organization QR login flow with token-based access and REST APIs.',
    stack: ['Kotlin', 'React', 'REST APIs', 'Authentication'],
  },
  {
    role: 'Android Developer',
    company: 'Lotusmodellen',
    location: 'Kristianstad',
    period: 'Sep 2024 - Nov 2024',
    summary:
      'Designed and developed TryggaCampus, an Android app addressing student health and addiction support using Kotlin, Jetpack Compose, and Firebase.',
    stack: ['Kotlin', 'Jetpack Compose', 'Firebase'],
  },
  {
    role: 'Technical Coach, IT & Alarm Representative',
    company: 'Lunds kommun',
    location: 'Lund',
    period: 'Jun 2018 - Present',
    summary:
      'Provide on-site IT support, user training, and troubleshooting for hardware and digital care platforms (Epsilon, Appva, LiveCare, Alfa Care). Configure, monitor, and coordinate safety alarm systems with external vendors alongside clinical care, delegated HSL tasks, and weekend coordination.',
    stack: ['Epsilon', 'Appva', 'LiveCare', 'Alarm Systems'],
  },
];

export const educationData = [
  {
    degree: 'B.Sc. in Computer Science (Kandidatexamen, 180 hp)',
    school: 'Kristianstad University',
    period: '2022 - 2025',
    detail:
      '52.5 credits in Java across six courses, plus React, TypeScript, databases, computer security, data communication, machine learning, and mobile development.',
  },
  {
    degree: 'German Language Studies (A1-A2, 15 hp)',
    school: 'University of Gothenburg',
    period: '2025 - 2026',
    detail: 'Pass with Distinction (VG).',
  },
  {
    degree: 'Diploma in Healthcare & Social Care',
    school: 'Komvux Lund',
    period: '2017 - 2018',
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
    description: 'Languages I use across university coursework, thesis work, and personal projects.',
    items: ['Kotlin', 'Java', 'Python', 'TypeScript', 'JavaScript', 'C#', 'Dart'],
  },
  {
    id: 'frontend-mobile',
    title: 'Frontend & Mobile',
    icon: 'Smartphone',
    description: 'Responsive web interfaces and cross-platform or native mobile apps.',
    items: ['React', 'Flutter', 'Jetpack Compose', 'HTML & CSS', 'Tailwind CSS', 'Figma'],
  },
  {
    id: 'backend-data',
    title: 'Backend & Databases',
    icon: 'Database',
    description: 'REST APIs, authentication flows, and relational, local, or document databases.',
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
    period: '2025 - 2026',
    category: 'Mobile',
    featured: true,
    image: '/projects/lifehub.jpg',
    imageAlt: 'Real screenshots from the LifeHub mobile app: voice capture, review, categories, and biometric vault',
    description:
      'Local-first Android organizer supporting Arabic, English, and Swedish voice capture with a review step before saving, document and photo attachments, exact reminders, and a biometric-protected private vault backed by SQLite.',
    tech: ['Flutter', 'Dart', 'Kotlin', 'SQLite', 'Cloudflare Workers'],
    githubUrl: 'https://github.com/OmarZarifa/life-hub',
    liveUrl: '',
  },
  {
    id: 'homesync',
    title: 'HomeSync',
    subtitle: 'Smart Home Management Platform',
    period: 'Jan 2025 - Jun 2025',
    category: 'Full-Stack & IoT',
    featured: true,
    image: '/projects/homesync.jpg',
    imageAlt: 'Preview interface of the HomeSync smart home management dashboard',
    description:
      'Web and mobile features with authentication and API integrations for real-time home device monitoring. Deployed, run, and tested in a Linux environment using Docker and MySQL.',
    tech: ['React', 'TypeScript', 'Python', 'Docker', 'MySQL', 'Linux'],
    githubUrl: 'https://github.com/OmarZarifa/smart-home-web',
    liveUrl: '',
  },
  {
    id: 'tryggacampus',
    title: 'TryggaCampus',
    subtitle: 'Student Health & Support Android App',
    period: 'Sep 2024 - Nov 2024',
    category: 'Mobile',
    featured: true,
    image: '/projects/tryggacampus.jpg',
    imageAlt: 'Preview screens of the TryggaCampus student wellness Android application',
    description:
      'Built for Lotusmodellen to address healthcare and addiction challenges among university students. Focused on clear mobile navigation, helpful resources, and Firebase integration.',
    tech: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Linux'],
    githubUrl: 'https://github.com/OmarZarifa/Trygga-Kampus',
    liveUrl: '',
  },
  {
    id: 'cloud-latency',
    title: 'Cloud Latency Prediction',
    subtitle: 'Machine Learning Performance Analysis',
    period: 'Sep 2024 - Nov 2024',
    category: 'Data & ML',
    featured: false,
    image: '/projects/cloud-latency.jpg',
    imageAlt: 'Data visualization charts from the Cloud Latency Prediction project',
    description:
      'Analyzed over 400,000 performance records from AWS, Azure, Google Cloud, and IBM to explore latency patterns using machine learning locally on a Linux system.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Jupyter'],
    githubUrl: 'https://github.com/OmarZarifa/machine-learning-project',
    liveUrl: '',
  },
  {
    id: 'homelens',
    title: 'HomeLens',
    subtitle: 'Lossless Self-Hosted Photo Capture',
    period: '2025 - 2026',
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
      'Fluent in Arabic, Swedish, and English, and recently finished university courses in German (A1-A2, VG).',
  },
  {
    id: 'side-tools',
    name: 'Practical Side Tools',
    icon: 'Wrench',
    description:
      'Building small everyday utilities, from commit exporters to finance and life-tracking apps, whenever a repetitive task gets annoying.',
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
      period: '2017 - 2018',
      label: 'Healthcare Roots',
      title: 'Starting as a Nurse Assistant',
      location: 'Komvux Lund · Lunds kommun',
      icon: 'HeartHandshake',
      accent: 'emerald',
      image: '/story/nurse-assistant.jpg',
      imageAlt: 'Omar Zarifa in navy-blue nurse assistant scrubs inside a Swedish clinic hallway',
      imageCaption: 'Nurse Assistant (Undersköterska), Lunds kommun',
      summary:
        'My work life began in healthcare after completing my diploma at Komvux Lund and earning the protected title of undersköterska. Working closely with residents, documentation, and delegated HSL tasks taught me to stay calm, communicate clearly, and value reliable routines.',
      takeaways: ['Patient Care', 'Team Coordination', 'HSL Tasks'],
      highlight: 'Protected title: Undersköterska',
    },
    {
      id: 'it-spark',
      step: '02',
      period: '2018 - Present',
      label: 'The Digital Spark',
      title: 'Discovering IT, Digital Tools & Safety Alarms',
      location: 'IT-ombud & Larmombud · Lunds kommun',
      icon: 'Cpu',
      accent: 'sky',
      image: '/story/it-alarm.jpg',
      imageAlt: 'Healthcare IT tablet, laptop, and wireless safety alarm pendant on a desk',
      imageCaption: 'IT Support & Safety Alarm Systems, Lunds kommun',
      summary:
        'Over time, I took on the IT representative and alarm coordinator role alongside my care work. Supporting colleagues in Epsilon, Appva, LiveCare, and Alfa Care, configuring safety alarms, and troubleshooting issues with external vendors sparked my interest in building better software.',
      takeaways: ['Epsilon & Appva', 'LiveCare & Alfa Care', 'Alarm Systems'],
      highlight: '8+ years bridging staff & technology',
    },
    {
      id: 'university',
      step: '03',
      period: '2022 - 2025',
      label: 'University',
      title: 'Three Years of Computer Science',
      location: 'Kristianstad University · 180 hp',
      icon: 'GraduationCap',
      accent: 'amber',
      image: '/story/hkr-graduation.jpg',
      imageAlt: 'Omar Zarifa standing beside the white HKR letters at Kristianstad University during graduation',
      imageCaption: 'Kristianstad University (HKR), Graduation 2025',
      summary:
        'I completed a three-year Bachelor of Science in Computer Science (180 credits) at Kristianstad University. I took six Java courses totaling 52.5 credits alongside React, TypeScript, Kotlin, databases, computer security, data communication, and machine learning.',
      takeaways: ['Java & Kotlin', 'React & TypeScript', 'Security & ML'],
      highlight: 'B.Sc. Computer Science (180 hp)',
    },
    {
      id: 'developer',
      step: '04',
      period: '2024 - 2026',
      label: 'Software Dev',
      title: 'Shipping Real Software & Research',
      location: 'Lotusmodellen · Sigma Technology',
      icon: 'Code2',
      accent: 'sky',
      image: '/story/software-dev.jpg',
      imageAlt: 'Developer laptop with code and an Android smartphone on a warm evening desk',
      imageCaption: 'Freja OrgID, TryggaCampus & Published Research',
      summary:
        'I built TryggaCampus in Kotlin and Jetpack Compose for student health, developed a Freja OrgID QR login integration in Kotlin and React for my thesis at Sigma Technology Embedded Network, and co-authored a peer-reviewed paper in Computers & Security (2026).',
      takeaways: ['Freja OrgID', 'TryggaCampus', 'Computers & Security'],
      highlight: 'Published research · 2026',
    },
    {
      id: 'combination',
      step: '05',
      period: 'Today',
      label: 'Both Worlds',
      title: 'Healthcare Experience Meets Software Development',
      location: 'Software Developer · Welfare Tech',
      icon: 'Layers',
      accent: 'dual',
      image: '/story/both-worlds.jpg',
      imageAlt: 'Sunlit Scandinavian desk with a laptop dashboard and healthcare tablet',
      imageCaption: 'Today: Software Development & Welfare Tech',
      summary:
        'Today I combine both backgrounds: knowing how people actually use digital tools during busy shifts, while building clean, secure web, mobile, and IoT software like LifeHub, HomeSync, and HomeLens.',
      takeaways: ['Full-Stack & Mobile', 'Welfare Tech', 'Practical Systems'],
      highlight: 'Ready for the next chapter',
    },
  ],
};

export const contactData = {
  index: '06',
  title: 'Contact',
  subtitle: 'Send me a message directly through this form.',
  description:
    'Whether it is about a software development role, a mobile or web project, or welfare technology, leave a message below and it will be sent straight to my inbox.',
  /**
   * Free static form endpoint via FormSubmit (standard HTML POST).
   * After submitting the first test message, check omarzarifa1@gmail.com and click "Activate Form".
   */
  formAction: 'https://formsubmit.co/omarzarifa1@gmail.com',
  redirectUrl: 'https://omarzarifa.github.io/?sent=1#contact',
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
