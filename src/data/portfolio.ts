export const PROFILE = {
  initials: 'SR',
  firstName: 'Salla',
  lastName: 'Renuka',
  fullName: 'Salla Renuka',
  eyebrow: 'B.Tech CSE (AI & ML) · Third-Year Student',
  roleLine: 'Computer Science and Engineering (AI & ML) · Sandip University',
  heroIntro:
    'Third-year B.Tech Computer Science and Engineering (AI & ML) student at Sandip University, Nashik, with research internship experience at IIT Tirupati on Machine Learning-based crack detection. Focused on Computer Vision, Deep Learning, Natural Language Processing (NLP), and full-stack AI engineering.',
  email: 'renuyadavsalla7@gmail.com',
  linkedin: 'https://www.linkedin.com/in/salla-renuka-803053331/',
  github: 'https://github.com/SallaRenuka',
  location: 'Nashik (Sandip University)',
  resumePath: '/Salla_Renuka_Resume.pdf',
  resumeFileName: 'Salla_Renuka_Resume.pdf',
} as const;

export const MARQUEE_SKILLS: readonly string[] = [
  'Python',
  'C++',
  'Machine Learning',
  'Computer Vision',
  'NLP',
  'FAISS',
  'BM25',
  'Cross-Encoder',
  'Llama 3.2',
  'Ollama',
  'FastAPI',
  'React',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'SQLite',
  'Supabase',
  'Tailwind CSS',
];

export const ABOUT_PARAGRAPHS: readonly string[] = [
  "Hello! I'm Salla Renuka, a third-year B.Tech Computer Science and Engineering (AI & ML) student at Sandip University, Nashik (2024–2028).",
  'My technical interests center on Computer Vision, Deep Learning, and Natural Language Processing (NLP) research. During my three-month research internship in the Mechanical Engineering Department at IIT Tirupati (January – March 2026), I studied Machine Learning, Deep Learning, and image processing techniques for real-time crack and defect detection in metal-based additive manufactured surfaces, documenting an AI-based framework in a research paper.',
  'Beyond research, I enjoy building end-to-end software systems — including HybridRAG, an NLP document question answering system using hybrid retrieval and local LLM generation, and BloodMitra, a deployed full-stack blood donation platform. As a Top 5 student in my branch and a Google Student Ambassador (2026), I aim to contribute to impactful AI/ML research and software engineering teams.',
];

export interface StatItem {
  value: string;
  countTarget?: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

export const ABOUT_STATS: readonly StatItem[] = [
  { value: '9.23', countTarget: 9.23, decimals: 2, label: 'CGPA (4 Semesters)' },
  { value: '96.3%', countTarget: 96.3, decimals: 1, suffix: '%', label: 'Senior Secondary' },
  { value: 'Top 5', label: 'CSE (AI & ML) Branch' },
];

export interface SkillCategory {
  title: string;
  items: readonly string[];
  variant?: 'default' | 'accent';
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    title: 'Programming Languages',
    items: ['Python', 'C', 'C++'],
  },
  {
    title: 'AI & Machine Learning',
    items: [
      'Machine Learning',
      'NLP',
      'FAISS',
      'BM25',
      'RRF',
      'Cross-Encoder Reranking',
      'Llama 3.2',
      'Ollama',
    ],
  },
  {
    title: 'Deep Learning & Computer Vision',
    items: [
      'CNN',
      'YOLO',
      'Faster R-CNN',
      'Transformer-based Models',
      'Image Processing (research study)',
    ],
  },
  {
    title: 'Web Development',
    items: ['FastAPI', 'React', 'TypeScript', 'Node.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    title: 'Databases',
    items: ['SQL', 'PostgreSQL', 'SQLite', 'Supabase'],
  },
  {
    title: 'Developer Tools & Technologies',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Render', 'Vercel', 'LaTeX'],
  },
  {
    title: 'Relevant Coursework',
    items: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Vision',
    ],
  },
  {
    title: 'Currently Learning',
    items: ['PyTorch', 'OpenCV', 'Express.js', 'Docker (Basics)'],
    variant: 'accent',
  },
];

export const INTERNSHIP = {
  organization: 'Indian Institute of Technology (IIT) Tirupati',
  department: 'Mechanical Engineering Department',
  location: 'Tirupati, Andhra Pradesh',
  position: 'Research Intern',
  duration: 'January 2026 – March 2026 (3 Months)',
  researchTopic:
    'Machine Learning-Based Framework for Real-Time Crack Detection and Quality Assessment in Additive Manufacturing.',
  responsibilities: [
    'Researched Machine Learning and Deep Learning techniques for crack and defect detection in 3D-printed metal components.',
    'Explored CNN, YOLO, Faster R-CNN and Transformer-based approaches for surface cracks, micro-cracks and porosity.',
    'Reviewed Computer Vision image processing techniques, including noise removal, image enhancement and edge detection, for improving defect identification.',
    'Documented research in a paper proposing an AI-based framework that combines Computer Vision and Machine Learning for real-time defect detection and quality assessment.',
  ],
  focusTags: ['Computer Vision', 'CNN', 'YOLO', 'Faster R-CNN', 'Transformers', 'Image Processing'],
} as const;

export const EDUCATION_PRIMARY = {
  degree: 'B.Tech – Computer Science and Engineering (AI & ML)',
  institution: 'Sandip University',
  location: 'Nashik',
  period: '2024 – 2028 (Present)',
  cgpa: '9.23',
  cgpaDetail: '4 Semesters',
  coursework: [
    'Data Structures & Algorithms',
    'Operating Systems',
    'Database Management Systems',
    'Computer Vision',
  ],
} as const;

export const EDUCATION_PRIOR = [
  {
    level: 'Senior Secondary',
    board: 'SSC Board',
    year: '2024',
    score: '96.3%',
  },
  {
    level: 'SSC',
    board: 'SSC Board',
    year: '2022',
    score: '88.8%',
  },
] as const;

export interface ProjectItem {
  title: string;
  shortTitle: string;
  date: string;
  category: string;
  description: string;
  problem: string;
  features: readonly string[];
  technologies: readonly string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    title: 'HybridRAG – AI-Powered Document Question Answering System',
    shortTitle: 'HybridRAG',
    date: 'August 2026 – Present',
    category: 'AI / NLP & Full-Stack',
    description:
      'An AI-powered NLP system for document question answering combining hybrid information retrieval with local LLM-based answer generation.',
    problem:
      'Combines dense semantic retrieval and sparse keyword matching with reranking to surface more relevant document context before generating grounded answers locally.',
    features: [
      'Developed an AI-powered NLP system for document question answering using FAISS and BM25 hybrid information retrieval.',
      'Integrated Reciprocal Rank Fusion (RRF) and Cross-Encoder reranking to combine and refine retrieval results.',
      'Integrated Llama 3.2 through Ollama for local LLM-based answer generation, with a Python (FastAPI) backend and React/TypeScript frontend.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'FAISS',
      'BM25',
      'RRF',
      'Cross-Encoder',
      'Llama 3.2',
      'Ollama',
    ],
    githubUrl: 'https://github.com/SallaRenuka/HybridRAG',
  },
  {
    title: 'BloodMitra: Blood Donation Platform',
    shortTitle: 'BloodMitra',
    date: '2026',
    category: 'Full-Stack Web Platform',
    description:
      'A deployed full-stack blood donation platform enabling ABO blood group donor matching, notifications, and real-time hospital inventory management.',
    problem:
      'Connects blood donors and hospitals through structured donor matching, real-time inventory visibility, and secure verification and access controls.',
    features: [
      'Built and deployed a full-stack platform with ABO blood group donor matching, notifications and real-time hospital inventory.',
      'Developed donor ID verification, authentication, role-based access control and document security.',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    githubUrl: 'https://github.com/SallaRenuka',
    liveUrl: 'https://blood-mitra.vercel.app/',
  },
];

export interface AchievementItem {
  title: string;
  tag: string;
  description: string;
  icon: 'trophy' | 'microscope' | 'sparkles' | 'users';
}

export const ACHIEVEMENTS: readonly AchievementItem[] = [
  {
    title: 'Academic Excellence',
    tag: 'Sandip University · 9.23 CGPA',
    description:
      'Scored among the Top 5 students in the CSE (AI & ML) branch at Sandip University, with 96.3% in Senior Secondary and 88.8% in SSC.',
    icon: 'trophy',
  },
  {
    title: 'IIT Tirupati Research Internship',
    tag: 'January – March 2026',
    description:
      'Selected as a Research Intern in the Mechanical Engineering Department at IIT Tirupati, documenting an AI-based crack detection framework in a research paper.',
    icon: 'microscope',
  },
  {
    title: 'Google Student Ambassador – 2026',
    tag: 'Selected · 2026',
    description:
      "Selected to represent Google's student learning initiatives and encourage peer learning on campus.",
    icon: 'sparkles',
  },
  {
    title: 'University Club Participation',
    tag: 'Campus Community',
    description:
      'Participated in university clubs, supporting collaborative teamwork and peer knowledge-sharing.',
    icon: 'users',
  },
];
