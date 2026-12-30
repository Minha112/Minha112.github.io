export const PROFILE = {
  name: 'Minha TV',
  heroName: 'Minha',
  role: 'Python Full Stack Developer',
  location: 'Malappuram, Kerala, India',
  educationShort: 'B.Tech Computer Science Engineering',
  tagline:
    'Driven by curiosity and a love for technology, I enjoy experimenting, learning and building things that solve real-world problems.',
  cgpa: '8.63 / 10',
  about: {
    headline: 'I build the whole application,',
    headlineAccent: 'not just one side of it.',
    paragraphs: [
      "I'm a Computer Science Engineering graduate and Python Full Stack Developer who enjoys turning ideas into practical digital experiences. I love exploring how things work, solving problems and building applications that combine thoughtful design with reliable functionality.",

      "Through internships and personal projects, I've gained hands-on experience developing web applications, working with databases, implementing authentication and bringing features from concept to completion. I'm always curious to learn, experiment and take on new challenges.",
    ],
  },
  email: 'minhatv781@gmail.com',
  github: 'https://github.com/Minha112',
  // Public repositories on GitHub, shown in About. Update it when you add more.
  githubProjects: 13,
  linkedin: 'https://www.linkedin.com/in/minha-tv-a54576372/',
  portrait: {
    src: '/images/minha-tv-portrait.webp',
    alt: 'Portrait of Minha TV',
  },
  // Hero circle: a cut-out PNG/WebP with a transparent background looks best;
  // a regular portrait photo also works and fills the circle.
  heroPortrait: {
    src: '/images/minha-tv-hero.webp',
    alt: 'Minha TV smiling on a balcony above green hills',
  },
  illustration: {
    src: '/images/anime-developer.svg',
    alt: 'Anime illustration of a smiling developer wearing headphones, working on a laptop at sunset',
  },
  cv: {
    path: '/cv/Minha-TV-CV.pdf',
    label: 'Download CV',
  },
};

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'Royal College of Engineering & Technology (KTU)',
    period: '2022–2026',
    highlight: 'CGPA: 8.63/10',
  },
];

export const EXPERIENCE = [
  {
    role: 'Junior Python Full Stack Intern',
    company: 'Knovista Technologies',
    period: '07/2026–Present',
    bullets: [
      'Developing and enhancing web application features using Python, Django and React.js.',

'Integrating REST APIs to connect frontend components with backend services.',

'Working with JavaScript, HTML and CSS to build responsive interfaces.',

'Using Git and GitHub for version control and collaborative development.',
    ],
  },
  {
    role: 'Python Developer Intern',
    company: 'OCUIZ Infotech',
    period: '01/2026–03/2026',
    bullets: [
     'Developed application features based on project requirements and user workflows.',
      ' Improved existing application functionality through debugging and code updates.',
       'Worked on integrating application components and maintaining project code using version control.',
    ],
  },
];

export const TRAINING = [
  {
    title: 'Full Stack Web Development Django with AI Tools',
    program: 'NextGen Employability Program',
    provider: 'Edunet Foundation in collaboration with EY',
    period: '12/2025–01/2026',
  },
];

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education-experience', label: 'Background' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];
