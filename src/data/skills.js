/**
 * Skills from Minha TV's resume and projects, plus tools confirmed by Minha.
 * Add only technologies Minha really uses.
 *
 * Logos live in public/images/tech/ (Devicon; Claude and Codex from Lobe Icons;
 * both MIT licence). The REST API icon was drawn for this site.
 * `color` tints the tile when a technology is hovered, focused or tapped.
 */
const PYTHON = {
  name: 'Python',
  logo: '/images/tech/python.svg',
  color: '#3776ab',
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Globe',
    accent: '#e8590c',
    description: 'Building clear, responsive interfaces for the browser.',
    items: [
      { name: 'HTML', logo: '/images/tech/html5.svg', color: '#e44d26', note: 'Semantic, accessible page structure.' },
      { name: 'CSS', logo: '/images/tech/css3.svg', color: '#1572b6', note: 'Responsive layouts, theming and animation.' },
      { name: 'JavaScript', logo: '/images/tech/javascript.svg', color: '#d9b600', note: 'Interactivity and logic in the browser.' },
      { name: 'React', logo: '/images/tech/react.svg', color: '#1ba8cc', note: 'Component-based interfaces connected to REST APIs.' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    accent: '#2b8a3e',
    description: 'Server-side logic, authentication and REST APIs.',
    items: [
      { ...PYTHON, note: 'The language behind my server-side work.' },
      { name: 'Django', logo: '/images/tech/django.svg', color: '#0c7a4d', note: 'Web apps, authentication and REST APIs.' },
      { name: 'REST API', logo: '/images/tech/rest-api.svg', color: '#0d7a6e', note: 'Connecting Django backends to React frontends.' },
      { name: 'FastAPI', logo: '/images/tech/fastapi.svg', color: '#009688', note: 'Fast Python APIs, used in Trinity Builders.' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    accent: '#1971c2',
    description: 'Storing and managing application data.',
    items: [
      { name: 'MySQL', logo: '/images/tech/mysql.svg', color: '#00758f', note: 'Relational database for structured application data.' },
      { name: 'SQLite', logo: '/images/tech/sqlite.svg', color: '#0f80cc', note: 'Lightweight, file-based database for development.' },
      { name: 'PostgreSQL', logo: '/images/tech/postgresql.svg', color: '#336791', note: 'The database engine behind Supabase.' },
      { name: 'Supabase', logo: '/images/tech/supabase.svg', color: '#249361', note: 'Hosted database and sign-in for web apps.' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    accent: '#7048e8',
    description: 'Languages for coursework, problem-solving and software.',
    items: [
      { ...PYTHON, note: 'My main language, from scripts to full-stack apps.' },
      { name: 'Java', logo: '/images/tech/java.svg', color: '#e76f00', note: 'Object-oriented programming and problem-solving.' },
      { name: 'C', logo: '/images/tech/c.svg', color: '#5c6bc0', note: 'Programming fundamentals and how memory works.' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    accent: '#d6336c',
    description: 'Version control, API testing and AI-assisted coding.',
    items: [
      { name: 'Git', logo: '/images/tech/git.svg', color: '#f03c2e', note: 'Tracking changes and collaborating on code.' },
      { name: 'GitHub', logo: '/images/tech/github.svg', color: '#6e5494', note: 'Hosting my projects and sharing code.' },
      { name: 'VS Code', logo: '/images/tech/vscode.svg', color: '#0078d4', note: 'My everyday code editor.' },
      { name: 'Postman', logo: '/images/tech/postman.svg', color: '#ff6c37', note: 'Testing and exploring APIs.' },
      { name: 'Claude', logo: '/images/tech/claude.svg', color: '#d97757', note: 'AI assistant for coding and debugging.' },
      { name: 'Codex', logo: '/images/tech/codex.svg', color: '#6a5cff', note: 'AI coding agent for development tasks.' },
    ],
  },
];

/** Resume skills that are practices rather than technologies, so have no logo. */
export const CORE_SKILLS = ['Data Structures and Algorithms', 'Debugging', 'API Integration'];
