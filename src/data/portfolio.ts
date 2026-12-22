export const PROFILE = {
  initials: 'SR',
  firstName: 'Salla',
  lastName: 'Renuka',
  fullName: 'Salla Renuka',
  eyebrow: 'B.Tech CSE (AI & ML) · Third-Year Student',
  roleLine: 'Computer Science and Engineering (AI & ML) · Sandip University',
  heroIntro:
    'B.Tech CSE (AI & ML) student at Sandip University with 9.23 CGPA and research internship experience at IIT Tirupati. Built full-stack and RAG-based AI applications using Python, FastAPI, React, TypeScript, Node.js, and PostgreSQL.',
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
  'RAG',
  'LLMs',
  'Llama 3.2',
  'Ollama',
  'FAISS',
  'BM25',
  'Cross-Encoder',
  'Computer Vision',
  'FastAPI',
  'React.js',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'SQLite',
  'Supabase',
  'Tailwind CSS',
];

export const ABOUT_PARAGRAPHS: readonly string[] = [
  "Hello! I'm Salla Renuka, a third-year B.Tech Computer Science and Engineering (AI & ML) student at Sandip University, Nashik (2024–2028) with a 9.23 CGPA.",
  'During my three-month research internship in the Mechanical Engineering Department at IIT Tirupati (January – March 2026), I studied Machine Learning, Deep Learning, and image processing techniques across CNN, YOLO, Faster R-CNN, and Transformer-based approaches for real-time crack and defect detection in metal additive manufactured surfaces, authoring a research paper proposing an AI-based framework.',
  'I build full-stack and RAG-based AI applications using Python, FastAPI, React, TypeScript, Node.js, and PostgreSQL — including BloodMitra, a deployed blood donation platform, and HybridRAG, a local LLM document question-answering system. As the highest CGPA holder in my branch and a Google Student Ambassador (2026), I aim to contribute to impactful AI/ML research and software engineering teams.',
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
  { value: '7', countTarget: 7, decimals: 0, label: 'Certifications' },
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
      'RAG',
      'LLMs (Llama 3.2, Ollama)',
      'FAISS',
      'BM25',
      'RRF',
      'Cross-Encoder Reranking',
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
    items: ['HTML', 'CSS', 'Tailwind CSS', 'React.js', 'TypeScript', 'Node.js', 'FastAPI'],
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
    items: ['Express.js', 'OpenCV', 'PyTorch', 'Docker (Basics)'],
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
    'Researched a framework for real-time crack detection and quality assessment of metal additive manufactured surfaces.',
    'Studied machine learning and deep learning techniques for detecting cracks and defects in 3D-printed metal components.',
    'Explored 4 model approaches: CNN, YOLO, Faster R-CNN and Transformer-based, for detecting surface cracks, micro-cracks and porosity.',
    'Reviewed image processing techniques (noise removal, image enhancement, edge detection) to improve defect identification.',
    'Authored a research paper proposing an AI framework combining computer vision and machine learning for real-time defect detection.',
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
    title: 'BloodMitra: Blood Donation Platform',
    shortTitle: 'BloodMitra',
    date: '2026',
    category: 'Full-Stack Web Platform',
    description:
      'A deployed full-stack platform connecting blood donors, recipients, and hospitals for emergency blood requests.',
    problem:
      'Connects blood donors, recipients, and hospitals with ABO-compatible matching, real-time inventory visibility across 8 blood groups, and verified access workflows.',
    features: [
      'Built and deployed a full-stack platform connecting blood donors, recipients and hospitals for emergency blood requests.',
      'Implemented ABO blood group-based donor matching with in-app notifications and a hospital portal with real-time inventory across 8 blood groups.',
      'Developed donor ID verification and rejection workflows, with authentication and role-based access control (RBAC).',
      'Secured donor documents by adding data protection measures and user access validation.',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    githubUrl: 'https://github.com/SallaRenuka',
    liveUrl: 'https://blood-mitra.vercel.app/',
  },
  {
    title: 'HybridRAG – AI-Powered Document Question Answering System',
    shortTitle: 'HybridRAG',
    date: 'August 2026 – Present',
    category: 'AI / RAG & Full-Stack',
    description:
      'A document question-answering system combining hybrid retrieval with local LLM-based answer generation.',
    problem:
      'Combines dense semantic retrieval (FAISS) and sparse keyword retrieval (BM25) with reranking to retrieve relevant context and improve answer relevance.',
    features: [
      'Developed a document question-answering system using FAISS and BM25 hybrid retrieval to find relevant information.',
      'Integrated Reciprocal Rank Fusion (RRF) and Cross-Encoder reranking to combine retrieval results and improve document relevance.',
      'Integrated Ollama with Llama 3.2 for local LLM answer generation, with a FastAPI backend and React/TypeScript frontend.',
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
      'Achieved the highest CGPA in the CSE (AI & ML) branch at Sandip University (9.23 CGPA), with 96.3% in Senior Secondary and 88.8% in SSC.',
    icon: 'trophy',
  },
  {
    title: 'IIT Tirupati Research Internship',
    tag: 'January – March 2026',
    description:
      'Selected as a Research Intern in the Mechanical Engineering Department at IIT Tirupati and authored a research paper proposing an AI framework for real-time defect detection.',
    icon: 'microscope',
  },
  {
    title: 'Google Student Ambassador – 2026',
    tag: 'Selected · 2026',
    description:
      "Selected to represent Google's student learning initiatives, promoting technology awareness and peer learning on campus.",
    icon: 'sparkles',
  },
  {
    title: 'University Club Participation',
    tag: 'Campus Community',
    description:
      'Participated in university clubs and student activities, supporting teamwork and knowledge-sharing.',
    icon: 'users',
  },
];
