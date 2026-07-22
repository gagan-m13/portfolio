import type { Project, SkillItem, ExperienceItem, AchievementItem, BlogPost } from '../types';

export const PERSONAL_INFO = {
  name: 'Gagan M',
  fullName: 'Gagan M.',
  role: 'Full Stack Web Developer',
  tagline: 'Detail-oriented Computer Science undergraduate crafting scalable full-stack applications & AI integrations.',
  typingTitles: [
    'React & Node.js Developer',
    'Full Stack Web Engineer',
    'Google Student Ambassador',
    'Problem Solver',
  ],
  bioIntro: `Computer Science undergraduate at U.B.D.T. College of Engineering with hands-on experience building scalable full-stack web applications, AI integrations, and containerized architectures.`,
  fullBio: `Detail-oriented Computer Science undergraduate at U.B.D.T. College of Engineering (VTU) with a CGPA of 8.49/10. Proficient in Java, JavaScript, and modern web frameworks (React.js, Node.js, Express.js), with a strong foundation in Data Structures, Algorithms, OOP, DBMS, and Computer Networks. Eager to leverage software engineering skills in a fast-paced development role or internship.`,
  status: 'Open for Full-time Roles & Internships',
  location: 'Davanagere, India',
  email: 'gaganchinnuu9@gmail.com',
  github: 'https://github.com/gagan-m13',
  linkedin: 'https://linkedin.com/in/gagan-m14',
  twitter: 'https://github.com/gagan-m13',
  resumeUrl: '/Gagan_M_Resume.pdf',
  avatarUrl: '/profile.jpeg',
};

export const SKILLS: SkillItem[] = [
  // Languages
  { name: 'JavaScript (ES6+)', iconName: 'SiJavascript', level: 95, category: 'Frontend', proficiencyText: 'Core language & async execution' },
  { name: 'Java', iconName: 'SiCplusplus', level: 88, category: 'Frontend', proficiencyText: 'Object-Oriented programming & OOP' },
  { name: 'HTML5 & CSS3', iconName: 'SiHtml5', level: 95, category: 'Frontend', proficiencyText: 'Semantic web layout & styling' },
  { name: 'React.js', iconName: 'SiReact', level: 92, category: 'Frontend', proficiencyText: 'React 19, Hooks, Vite & SPA' },

  // Backend & Frameworks
  { name: 'Node.js', iconName: 'SiNodedotjs', level: 90, category: 'Backend', proficiencyText: 'Asynchronous event-driven architecture' },
  { name: 'Express.js', iconName: 'SiExpress', level: 92, category: 'Backend', proficiencyText: 'REST APIs, middleware & auth' },
  { name: 'Streamlit', iconName: 'SiPython', level: 85, category: 'Backend', proficiencyText: 'AI dashboard & Python interfaces' },
  { name: 'REST APIs', iconName: 'SiPostman', level: 95, category: 'Backend', proficiencyText: 'Endpoint design & integration pipelines' },

  // Databases
  { name: 'MongoDB', iconName: 'SiMongodb', level: 88, category: 'Database', proficiencyText: 'NoSQL collection schemas & indexing' },
  { name: 'MySQL', iconName: 'SiMysql', level: 85, category: 'Database', proficiencyText: 'Relational DBMS & SQL queries' },

  // Tools & DevOps
  { name: 'Docker', iconName: 'SiDocker', level: 82, category: 'Tools', proficiencyText: 'Isolated container environment execution' },
  { name: 'Git & GitHub', iconName: 'SiGithub', level: 92, category: 'Tools', proficiencyText: 'Version control & open source workflows' },
  { name: 'VS Code', iconName: 'SiVisualstudiocode', level: 95, category: 'Tools', proficiencyText: 'Primary IDE & debugging environment' },
  { name: 'Postman', iconName: 'SiPostman', level: 90, category: 'Tools', proficiencyText: 'API testing & automated suites' },

  // Core CS
  { name: 'Data Structures & Algorithms', iconName: 'SiLeetcode', level: 90, category: 'Core CS', proficiencyText: 'DSA problem solving & complexity analysis' },
  { name: 'Object-Oriented Programming (OOP)', iconName: 'SiCplusplus', level: 92, category: 'Core CS', proficiencyText: 'Class design, inheritance & modularity' },
  { name: 'DBMS & Computer Networks', iconName: 'SiBrainly', level: 88, category: 'Core CS', proficiencyText: 'Relational design & network protocols' },
  { name: 'Operating Systems', iconName: 'SiBrainly', level: 85, category: 'Core CS', proficiencyText: 'Process management & memory' },
];

export const PROJECTS: Project[] = [
  {
    id: 'online-compiler',
    title: 'Online Code Compiler',
    subtitle: 'Containerized Multi-Language Code Execution Engine',
    description: 'Engineered a secure, containerized multi-language online compiler supporting Java, Python, and C++ execution inside isolated Docker environments.',
    fullDescription: 'Designed and built robust RESTful APIs using Node.js for code submission, compilation tracking, and error-handling pipelines. Implemented isolated environment execution using Docker containers to safeguard host system security during runtime.',
    category: 'Full Stack',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200',
    techStack: ['Node.js', 'Express.js', 'Docker', 'Java', 'Python', 'C++'],
    features: [
      'Engineered a secure, containerized multi-language compiler supporting Java, Python, and C++',
      'Implemented isolated execution using Docker containers to safeguard host system security',
      'Designed robust RESTful APIs using Node.js for code submission and compilation tracking'
    ],
    githubUrl: 'https://github.com/gagan-m13/online-compiler',
    liveUrl: 'https://github.com/gagan-m13/online-compiler',
    featured: true,
    metrics: 'Docker Container Isolation | Multi-Language Support'
  },
  {
    id: 'bitereels',
    title: 'Bitereels – Food Discovery Platform',
    subtitle: 'Reels-Style Short Video Food Discovery Platform',
    description: 'Developed a full-stack, reels-style food discovery application enabling restaurant partners to upload short-form video content.',
    fullDescription: 'Constructed a scalable backend architecture with Express.js and MongoDB to handle user authentication, media uploads, and global state interactions (likes, saves).',
    category: 'Full Stack',
    thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200',
    techStack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    features: [
      'Developed a reels-style food discovery app for short-form video content',
      'Scalable backend architecture with Express.js and MongoDB for auth & media uploads',
      'Global state interaction pipelines handling user likes, saves, and video feeds'
    ],
    githubUrl: 'https://github.com/gagan-m13/bite-reels',
    liveUrl: 'https://bite-reels.vercel.app',
    featured: true,
    metrics: 'Live Vercel Deployment | MongoDB Backend'
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    subtitle: 'ATS Resume Evaluation & Feedback Tool Powered by Gemini API',
    description: 'Built an AI-driven resume evaluation tool designed to cross-reference application text against modern ATS criteria using Gemini API.',
    fullDescription: 'Integrated Gemini API to generate granular feedback, keyword deficiency analysis, and automated structural layout recommendations for job applicants.',
    category: 'Full Stack',
    thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=1200',
    techStack: ['Python', 'Streamlit', 'Gemini API', 'REST APIs'],
    features: [
      'Cross-references application resume text against modern ATS screening criteria',
      'Integrated Gemini API to generate granular feedback and keyword deficiency reports',
      'Automated structural layout recommendations and candidate scoring'
    ],
    githubUrl: 'https://github.com/gagan-m13/resume-analyzer',
    liveUrl: 'https://github.com/gagan-m13/resume-analyzer',
    featured: true,
    metrics: 'Gemini AI API Integrated | ATS Criteria Scorer'
  },
  {
    id: 'personal-recommendation-system',
    title: 'Personal Recommendation System',
    subtitle: 'Preference Personalization & Choice Recommendation Engine',
    description: 'An intelligent recommendation system designed to analyze user preferences and suggest optimal choices tailored to individual interests.',
    fullDescription: 'Built with TypeScript and modern algorithmic filtering, Personal Recommendation System processes user choices and preference vectors to calculate high-affinity content recommendations.',
    category: 'Full Stack',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
    techStack: ['TypeScript', 'React.js', 'Node.js', 'REST APIs'],
    features: [
      'Analyzes user preference vectors for targeted choice recommendations',
      'Strongly-typed TypeScript architecture for reliable data processing',
      'Dynamic search and score visualization dashboard'
    ],
    githubUrl: 'https://github.com/gagan-m13/personal-Recommendation-System',
    liveUrl: 'https://github.com/gagan-m13/personal-Recommendation-System',
    featured: false,
    metrics: 'TypeScript Architecture | Preference Vectors'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'leadership-1',
    role: 'Hackathon Lead',
    company: 'U.B.D.T. College of Engineering',
    location: 'Davanagere, India',
    period: 'Campus Event',
    type: 'Leadership',
    description: [
      'Spearheaded the planning, logistics, and execution of a 24-hour National Level Hackathon.',
      'Managed cross-functional volunteer groups and technical evaluation panels for participating teams.'
    ],
    techStack: ['Event Management', 'Technical Logistics', 'Team Leadership']
  },
  {
    id: 'leadership-2',
    role: 'Google Student Ambassador',
    company: 'Developer Student Initiatives',
    location: 'Campus Chapter',
    period: 'Campus Leadership',
    type: 'Leadership',
    description: [
      'Championed Google developer technologies on campus by hosting interactive technical workshops.',
      'Guided 100+ engineering students through cloud, web development, and AI streams.'
    ],
    techStack: ['Google Cloud', 'Web Streams', 'Mentorship', 'Workshops']
  },
  {
    id: 'leadership-3',
    role: 'Technical Coordinator',
    company: 'Department of Computer Science & Engineering',
    location: 'U.B.D.T. College of Engineering',
    period: 'Departmental Leadership',
    type: 'Leadership',
    description: [
      'Coordinated departmental coding competitions and technical symposiums.',
      'Acted as an active liaison between faculty members and student software developers.'
    ],
    techStack: ['Coding Competitions', 'Symposiums', 'Departmental Liaison']
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'Academic CGPA',
    count: 8,
    suffix: '.49 / 10',
    description: 'B.E. in Computer Science & Engineering at U.B.D.T. College of Engineering (VTU)',
    iconName: 'FiAward'
  },
  {
    id: 'ach-2',
    title: 'Google × Kaggle AI Agents',
    count: 2025,
    suffix: '',
    description: '5-Day Intensive AI Agents Course (LLM workflows, agent reasoning & planning)',
    iconName: 'FiCheckCircle'
  },
  {
    id: 'ach-3',
    title: 'National Hackathon Lead',
    count: 24,
    suffix: '-Hr Event',
    description: 'Spearheaded 24-Hour National Level Hackathon at U.B.D.T. College of Engineering',
    iconName: 'FiCode'
  },
  {
    id: 'ach-4',
    title: 'Brain Train Hackathon',
    count: 3,
    suffix: '-Day Event',
    description: 'Participated in 3-day Brain Train Workshop & Hackathon by CADD Centre',
    iconName: 'FiTerminal'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'ai-agents-course',
    slug: 'insights-from-google-kaggle-ai-agents-intensive',
    title: 'Insights from Google × Kaggle AI Agents Intensive Course',
    summary: 'Key takeaways on building autonomous AI Agents, LLM reasoning workflows, and agentic planning.',
    publishedDate: '2025',
    readTime: '5 min read',
    tags: ['AI Agents', 'Gemini API', 'Python', 'Kaggle'],
    content: 'Autonomous AI agents represent the next milestone in software engineering...'
  }
];
