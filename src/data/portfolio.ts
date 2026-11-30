export interface SkillCategory {
  id: 'frontend' | 'backend' | 'databases' | 'tools';
  label: string;
  accent: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  frameCode: string;
  role: string;
  company: string;
  period: string;
  status: string;
  bullets: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  reelCode: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  periodOrStatus: string;
}

export interface SceneMeta {
  id: string;
  code: string;
  label: string;
  shotLabel: string;
  navLabel?: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    name: 'P B BALAJI',
    shortMonogram: 'PB',
    title: 'Software Developer | Frontend (HTML, CSS, JavaScript) | Python',
    rotatingRoles: [
      'Frontend Developer',
      'Python Full Stack',
      'AI/Computer Vision',
    ],
    location: 'Nagari, Andhra Pradesh, India',
    phone: '9392825831',
    email: 'pbbalaji777@gmail.com',
    linkedinDisplay: 'linkedin.com/in/pbalaji-ai',
    linkedinUrl: 'https://linkedin.com/in/pbalaji-ai',
    githubDisplay: 'github.com/pbbalaji77',
    githubUrl: 'https://github.com/pbbalaji77',
    portraitCutout: '/assets/balaji_cutout.png',
    portraitFallback: '/assets/balaji_profile.jpeg',
    resumePdf: '/assets/P_B_BALAJI___Resume.pdf',
    resumeFileName: 'P_B_BALAJI_Resume.pdf',
  },

  scenes: [
    { id: 'hero', code: 'SCENE 01', label: 'PROLOGUE', shotLabel: 'LOFTED DRIVE' },
    { id: 'about', code: 'SCENE 02', label: 'PROFILE', shotLabel: 'COVER DRIVE', navLabel: 'About' },
    { id: 'skills', code: 'SCENE 03', label: 'ARSENAL', shotLabel: 'HELICOPTER WHIP', navLabel: 'Skills' },
    { id: 'experience', code: 'SCENE 04', label: 'CHRONICLE', shotLabel: 'PULL SHOT', navLabel: 'Experience' },
    { id: 'projects', code: 'SCENE 05', label: 'FEATURES', shotLabel: 'SQUARE CUT', navLabel: 'Projects' },
    { id: 'education', code: 'SCENE 06', label: 'CREDENTIALS', shotLabel: 'PADDLE SCOOP' },
    { id: 'contact', code: 'SCENE 07', label: 'FINALE', shotLabel: 'VICTORY SIX', navLabel: 'Contact' },
  ] as SceneMeta[],

  about: {
    summary:
      'Fresher Software Developer and B.Tech Electronics and Communication Engineering graduate (2026, 74%) with strong frontend fundamentals in HTML, CSS, and JavaScript and working knowledge of SQL/MySQL. Completed 2 internships, built 3 end-to-end projects, and deployed 2 live web applications. Currently training in Python Full Stack development at Codegnan IT Solutions. Strong problem-solving skills and ready to work in a fast-paced environment.',
    stats: [
      { value: '2', label: 'Internships' },
      { value: '3', label: 'End-to-End Projects' },
      { value: '2', label: 'Live Web Apps' },
      { value: '2026', label: 'B.Tech ECE 2026' },
    ],
  },

  skillOrbitCategories: [
    {
      id: 'frontend',
      label: 'Frontend',
      accent: '#ff9f43',
      items: [
        'HTML',
        'CSS',
        'JavaScript',
        'React.js',
        'Responsive Web Design',
        'DOM Manipulation',
        'Streamlit UI',
      ],
    },
    {
      id: 'backend',
      label: 'Backend & Programming',
      accent: '#38bdf8',
      items: [
        'Python',
        'Django',
        'Express.js',
        'REST APIs',
        'Data Structures',
        'Algorithms',
        'Node.js (learning)',
      ],
    },
    {
      id: 'databases',
      label: 'Databases & Stack',
      accent: '#ffb36b',
      items: ['SQL', 'MySQL', 'MongoDB', 'MERN Stack'],
    },
    {
      id: 'tools',
      label: 'Tools & Professional',
      accent: '#2dd4bf',
      items: [
        'Git',
        'GitHub',
        'Docker',
        'Linux',
        'Microsoft Office (Excel, Word, PowerPoint)',
        'Problem Solving',
        'Analytical Thinking',
        'Communication',
        'Quick Learner',
        'Teamwork',
      ],
    },
  ] as SkillCategory[],

  skillsFullMatrix: [
    {
      group: 'Frontend',
      items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Responsive Web Design', 'DOM Manipulation', 'Streamlit UI'],
    },
    {
      group: 'Backend',
      items: ['Python', 'Django', 'Express.js', 'REST APIs'],
    },
    {
      group: 'Databases',
      items: ['SQL', 'MySQL', 'MongoDB'],
    },
    {
      group: 'MERN Stack',
      items: ['MongoDB', 'Express.js', 'React.js', 'Node.js (learning)'],
    },
    {
      group: 'Programming',
      items: ['Python', 'JavaScript', 'Data Structures', 'Algorithms'],
    },
    {
      group: 'Tools',
      items: ['Git', 'GitHub', 'Docker', 'Linux', 'Microsoft Office (Excel, Word, PowerPoint)'],
    },
    {
      group: 'Professional',
      items: ['Problem Solving', 'Analytical Thinking', 'Communication', 'Quick Learner', 'Teamwork'],
    },
  ],

  experience: [
    {
      id: 'codegnan',
      frameCode: 'REEL 01 // CURRENT',
      role: 'Python Full Stack Trainee',
      company: 'Codegnan IT Solutions',
      period: 'Aug 2026 – Present',
      status: 'Active Training',
      bullets: [
        'Building responsive web pages and interactive features using HTML, CSS, and JavaScript as part of full stack training.',
        'Developing database-driven web applications with Python, Django, and MySQL; using Git and GitHub for version control.',
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'Django', 'MySQL', 'Git'],
    },
    {
      id: 'haystack',
      frameCode: 'REEL 02 // AI & CV',
      role: 'AI Software Intern Trainee',
      company: 'Haystack Robotics Intelligence',
      period: 'Dec 2025 – May 2026',
      status: 'Internship Completed',
      bullets: [
        'Developed real-time person detection and tracking pipelines in Python using OpenCV, YOLO, and OpenVINO.',
        'Optimized YOLOv8 inference on Intel GPU using OpenVINO; analyzed models across 6 metrics (accuracy, precision, recall, F1-score, latency, hardware utilization).',
        'Debugged pipelines to improve reliability; best model reached 80% accuracy in AI smart object detection and obstacle detection.',
      ],
      tags: ['Python', 'OpenCV', 'YOLOv8', 'OpenVINO', 'Intel GPU'],
    },
    {
      id: 'prodigy',
      frameCode: 'REEL 03 // REMOTE',
      role: 'Software Developer Intern',
      company: 'Prodigy Infotech (Remote)',
      period: 'Aug 2025 – Sep 2025',
      status: 'Internship Completed',
      bullets: [
        'Developed Python applications, including a Sudoku solver using backtracking, and tested them against multiple puzzle inputs.',
        'Performed web scraping to extract, clean, and organize structured data.',
      ],
      tags: ['Python', 'Backtracking', 'Web Scraping', 'Testing'],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'resume-analyzer',
      reelCode: 'FEATURE 01',
      title: 'AI-Powered Resume Analyzer and Job Matching System',
      shortDesc:
        'Live web app that extracts skills, scores resume quality, matches job descriptions, and identifies skill gaps.',
      fullDesc:
        'Built and deployed a live web application with an interactive user interface that parses resumes, extracts technical skills, scores overall resume quality, compares profiles against target job descriptions, and highlights missing skill gaps.',
      highlights: [
        'Automated skill extraction and resume quality scoring',
        'Job description matching and clear skill-gap breakdown',
        'Deployed live interactive web UI with Streamlit, HTML, and CSS',
      ],
      tech: ['Python', 'NLP', 'Streamlit', 'HTML/CSS'],
      liveUrl: 'https://ai-resume-job-matcher2026.streamlit.app',
      githubUrl: 'https://github.com/pbbalaji77/ai-resume-job-matcher',
    },
    {
      id: 'fake-news',
      reelCode: 'FEATURE 02',
      title: 'AI-Powered Fake News Detection System',
      shortDesc:
        'Live REAL/FAKE news classifier comparing 3 models (Logistic Regression, Naive Bayes, Linear SVM) with explainable results.',
      fullDesc:
        'Built and deployed a live REAL/FAKE news classification web application leveraging TF-IDF vectorization and comparing three classical ML models side by side—Logistic Regression, Naive Bayes, and Linear SVM—with explainable classification outputs.',
      highlights: [
        'Multi-model comparison: Logistic Regression, Naive Bayes, Linear SVM',
        'TF-IDF feature extraction pipeline with explainable predictions',
        'Live public web app deployed on Streamlit',
      ],
      tech: ['Python', 'Scikit-learn', 'TF-IDF', 'Streamlit'],
      liveUrl: 'https://ai-fake-news-detection-2026.streamlit.app',
      githubUrl: 'https://github.com/pbbalaji77/ai-fake-news-detection',
    },
    {
      id: 'person-tracking',
      reelCode: 'FEATURE 03',
      title: 'Real-Time Person Detection and Tracking System',
      shortDesc:
        'Real-time detection and tracking pipeline optimized with OpenVINO to reduce CPU workload.',
      fullDesc:
        'Engineered a real-time computer vision person detection and tracking pipeline using Python, YOLOv8, and OpenCV, accelerated via OpenVINO optimization to significantly reduce CPU workload during continuous inference.',
      highlights: [
        'Real-time multi-frame person detection and tracking',
        'YOLOv8 inference optimization using OpenVINO',
        'Reduced CPU workload for smoother edge execution',
      ],
      tech: ['Python', 'YOLOv8', 'OpenCV', 'OpenVINO'],
      githubUrl: 'https://github.com/pbbalaji77',
    },
  ] as ProjectItem[],

  education: [
    {
      degree: 'B.Tech, Electronics and Communication Engineering',
      institution: 'Mohan Babu University',
      period: '2022–2026',
      score: '74%',
    },
    {
      degree: 'Intermediate',
      institution: 'Sri Sai Vivekananda Junior College',
      period: '2020–2022',
      score: '63%',
    },
    {
      degree: 'Secondary School',
      institution: 'Sri Saraswathi Vignana Mandir',
      period: '2020',
      score: '93%',
    },
  ] as EducationItem[],

  certifications: [
    {
      title: 'Internship Certificate',
      issuer: 'Haystack Robotics Intelligence',
      periodOrStatus: 'Dec 2025 – May 2026',
    },
    {
      title: 'Internship Certificate',
      issuer: 'Prodigy Infotech',
      periodOrStatus: 'Aug 2025 – Sep 2025',
    },
    {
      title: 'Python Full Stack Development Program',
      issuer: 'Codegnan IT Solutions',
      periodOrStatus: 'In Progress',
    },
  ] as CertificationItem[],
} as const;
