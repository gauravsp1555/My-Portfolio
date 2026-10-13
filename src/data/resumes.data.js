/**
 * Role-Specific Resumes Data
 * Central single source of truth for:
 * 1. Web / Full Stack Development Resume
 * 2. AI / Machine Learning Engineer Resume
 * 3. Data Analyst / Data Scientist Resume
 * 4. Master / Comprehensive Resume
 */

export const RESUME_COMMON_INFO = {
  name: 'Gaurav Prakash Sapkar',
  contact: {
    phone: '+91 9764682109',
    email: 'gauravsapkar75@gmail.com',
    linkedin: 'linkedin.com/in/gauravsapkarofficial',
    linkedinUrl: 'https://linkedin.com/in/gauravsapkarofficial',
    github: 'github.com/gauravsp1555',
    githubUrl: 'https://github.com/gauravsp1555',
    location: 'Pune, Maharashtra, India',
  },
  education: [
    {
      institution: 'J.T. Mahajan College of Engineering & Technology',
      location: 'Jalgaon, MH',
      degree: 'B.Tech in Computer Engineering — CGPA: 7.77',
      period: '2023 - 2026',
    },
    {
      institution: 'Government Polytechnic, Jalgaon',
      location: 'Jalgaon, MH',
      degree: 'Diploma in Computer Engineering — 73.66%',
      period: '2021 - 2023',
    },
    {
      institution: 'Kusumtai Madhukarrav Chaudhary School, Faizpur',
      location: 'Faizpur, MH',
      degree: 'SSC (10th Standard) — 84.20%',
      period: '2017 - 2018',
    },
  ],
  experience: [
    {
      title: 'Application Trainee Intern – Tech Tech IT Services',
      location: 'Pune, Maharashtra On-Site',
      period: '2026 - Present',
      bullets: [
        'Supported application development, testing, and debugging in a structured internship program.',
        'Documented issues and resolutions in structured reports for team review.',
        'Led task allocation for the Karyah app across Frontend, Backend, and Database teams.',
        'Coordinated with QA engineers to track milestones and ensure on-time delivery.',
      ],
    },
    {
      title: 'Artificial Intelligence & Machine Learning Intern – SURE Trust (AICTE Approved)',
      location: 'Remote',
      period: '2024 - 2025',
      bullets: [
        'Built ML pipelines (Scikit-learn, TensorFlow/Keras, Hugging Face) and automated SQL/EDA/deployment workflows, reducing manual effort by 60% while ensuring operational excellence with dashboards, runbooks, and audit-ready reports.',
      ],
    },
  ],
  certifications: [
    'Claude Certified (Anthropic) – Claude 101, Platform 101, Code 101, Code in Action, Cowork',
    'Python Programming – Google for Education & HCL GUVI',
    'Web Developer Certification – Skill India (under Maha-Jyoti, Govt. of Maharashtra)',
    'Python Coder & Code Forker Badge – Kaggle.com',
    'National Level Hackathon Participant – GHR Hack 1.0, Institution\'s Innovation Council (IIC)',
  ],
};

export const RESUME_TRACKS = [
  {
    id: 'web',
    roleTitle: 'Web & Full Stack Developer',
    shortRole: 'Full Stack Web',
    badge: 'Frontend / Backend / Full Stack',
    iconName: 'Globe',
    fileName: 'Gaurav_Sapkar_Resume_Web.pdf',
    downloadPath: '/Gaurav_Sapkar_Resume_Web.pdf',
    colorGradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    accentColor: '#06b6d4',
    summary:
      'Python Full Stack & Frontend Developer and B.Tech Computer Engineering student (2026) skilled in building end-to-end web applications with React, Next.js, TypeScript, Django, FastAPI, and REST APIs. Experienced in responsive UI/UX, modular component architecture, JWT authentication, and Agile software workflows.',
    highlightSkills: ['React.js', 'Next.js', 'TypeScript', 'FastAPI', 'Tailwind CSS', 'REST APIs', 'PostgreSQL / MySQL'],
    technicalSkills: [
      { cat: 'Languages', val: 'JavaScript (ES6+), TypeScript, Python (Advanced), SQL, HTML5, CSS3' },
      { cat: 'Web & Full Stack', val: 'React, Next.js (App Router), Vite, Django, FastAPI, Flask, REST APIs, Tailwind CSS, MUI' },
      { cat: 'Architecture & UI', val: 'Component Design, State Management, Responsive Web Design, PWA, WebRTC, Three.js' },
      { cat: 'Databases & Tools', val: 'MySQL, Git, GitHub, Postman, Vercel, VS Code, Linux/Bash, Agile Workflows' },
    ],
    projects: [
      {
        title: 'Product Admin Dashboard | Next.js, TypeScript, Tailwind CSS, Axios, REST API',
        date: '2026',
        bullets: [
          'Engineered an administrative dashboard featuring responsive product inventory tables, search/filter controls, and KPI metrics.',
          'Integrated secure JWT authentication and protected routing with DummyJSON REST API services.',
          'Optimized component rendering, API data fetching, and error handling for responsive cross-device usability.',
        ],
      },
      {
        title: 'TaskMaster | React, TypeScript, Vite, MUI, WebRTC, Gemini Nano',
        date: '2026',
        bullets: [
          'Built a polished task planner PWA with offline support, priority labels, and dark/light themes.',
          'Engineered P2P sync via WebRTC with QR pairing and conflict-free client-side merging.',
          'Integrated AI emoji suggestions using Chrome\'s Gemini Nano LanguageModel API.',
          'Added task sharing via links/QR codes, speech synthesis, and JSON import/export.',
        ],
      },
      {
        title: 'Modern 3D Interactive Portfolio | React 19, Three.js, WebGL, Vite',
        date: '2026',
        bullets: [
          'Developed interactive single-page portfolio with custom Three.js WebGL particle space galaxy scene.',
          'Engineered dynamic dark/light theme switching, smooth section scrolling, and accessible semantic layouts.',
          'Implemented responsive component architecture achieving high Lighthouse performance scores.',
        ],
      },
      {
        title: 'React + Vite Starter Template | React, Vite, ESLint, SWC/Oxc',
        date: '2025',
        bullets: [
          'Configured minimal React + Vite production setup with instant HMR and strict ESLint rules.',
          'Documented integration of TypeScript + type-aware linting for scalable enterprise applications.',
        ],
      },
    ],
  },
  {
    id: 'ai',
    roleTitle: 'AI & Machine Learning Engineer',
    shortRole: 'AI & Machine Learning',
    badge: 'LLMs / NLP / Deep Learning / Vision',
    iconName: 'BrainCircuit',
    fileName: 'Gaurav_Sapkar_Resume_AI.pdf',
    downloadPath: '/Gaurav_Sapkar_Resume_AI.pdf',
    colorGradient: 'linear-gradient(135deg, #a855f7, #ec4899)',
    accentColor: '#a855f7',
    summary:
      'Machine Learning & AI Engineer and B.Tech Computer Engineering student (2026) specializing in LLMs, NLP, Deep Learning, and end-to-end ML model deployment. Experienced in Scikit-learn, TensorFlow, PyTorch, Hugging Face Transformers, LangChain, RAG pipelines, and deploying high-throughput AI microservices with Python and FastAPI.',
    highlightSkills: ['Python', 'Scikit-Learn', 'TensorFlow / PyTorch', 'Hugging Face', 'FastAPI', 'Gemini Flash API', 'RAG / LangChain'],
    technicalSkills: [
      { cat: 'Languages', val: 'Python (Advanced), SQL, JavaScript, TypeScript' },
      { cat: 'ML/DL & AI', val: 'Scikit-learn, TensorFlow, PyTorch, Hugging Face Transformers, LangChain, RAG, LLMs (Gemini, OpenAI), Prompt Engineering' },
      { cat: 'NLP & Computer Vision', val: 'NLP, Text Summarization, TTS, Hugging Face Pipelines, OpenCV, YOLOv8, Object Detection, OCR' },
      { cat: 'Frameworks & Tools', val: 'FastAPI, Flask, Streamlit, Pandas, NumPy, Matplotlib, Jupyter Notebook, Git, MySQL' },
    ],
    projects: [
      {
        title: 'AI-Powered Resume Analyzer | Python, FastAPI, Gemini 2.5, PyMuPDF, Matplotlib',
        date: '2026',
        bullets: [
          'Developed backend to parse PDF resumes into structured JSON schemas using Gemini Flash API.',
          'Designed fuzzy skill-matching engine with curated role sets + Gemini LLM fallback.',
          'Delivered career advisor suggestions (skill gaps, prioritized learning roadmap, match score).',
          'Generated dynamic skill gap bar charts returned via JSON payloads for seamless frontend rendering.',
        ],
      },
      {
        title: 'AI News Anchor | Python, TensorFlow, Hugging Face, FastAPI',
        date: '2025',
        bullets: [
          'Architected personalized AI news anchor with LLM-powered summarization and Text-To-Speech (TTS).',
          'Fine-tuned transformer models for multi-category news classification & key takeaway extraction.',
          'Deployed full app on Streamlit + Flask with multi-category automated news pipeline.',
        ],
      },
      {
        title: 'Titanic Survival Prediction (ML) | Python, Scikit-Learn, Random Forest, EDA',
        date: '2025',
        bullets: [
          'Built end-to-end ML classification pipeline using Random Forest and Logistic Regression.',
          'Conducted missing-value imputation, Title feature engineering, and ROC evaluation curves.',
          'Evaluated model accuracy and tuned hyperparameters to maximize predictive precision.',
        ],
      },
      {
        title: 'TaskMaster (On-Device AI) | React, TypeScript, Gemini Nano LanguageModel API',
        date: '2026',
        bullets: [
          'Integrated privacy-first local AI on-device inference using Chrome\'s Gemini Nano LLM for contextual task labeling.',
          'Implemented offline-first AI processing with zero server latency and client-side data privacy.',
        ],
      },
    ],
  },
  {
    id: 'data',
    roleTitle: 'Data Analyst & Data Scientist',
    shortRole: 'Data Analytics & SQL',
    badge: 'SQL / EDA / Pandas / Business Insights',
    iconName: 'BarChart3',
    fileName: 'Gaurav_Sapkar_Resume_Data.pdf',
    downloadPath: '/Gaurav_Sapkar_Resume_Data.pdf',
    colorGradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
    accentColor: '#10b981',
    summary:
      'Data Analyst & Data Scientist and B.Tech Computer Engineering student (2026) skilled in relational database querying (SQL), statistical data analysis, and exploratory data analysis (EDA). Proficient in Python, Pandas, NumPy, Matplotlib, Seaborn, and extracting actionable business intelligence from complex structured and unstructured datasets.',
    highlightSkills: ['SQL (Advanced)', 'MySQL', 'Pandas & NumPy', 'Matplotlib & Seaborn', 'EDA', 'Feature Engineering', 'Relational DB Design'],
    technicalSkills: [
      { cat: 'Languages', val: 'Python (Advanced), SQL (Advanced), JavaScript' },
      { cat: 'Data Science & Analytics', val: 'Pandas, NumPy, Matplotlib, Seaborn, EDA, Feature Engineering, Data Cleaning, Statistical Analysis' },
      { cat: 'Databases & Warehousing', val: 'MySQL, Relational Database Design, Complex Joins, Window Functions, Indexing, Schema Optimization' },
      { cat: 'Tools & Platforms', val: 'Jupyter Notebook, Excel, VS Code, Git, GitHub, REST APIs, Agile Workflows' },
    ],
    projects: [
      {
        title: 'SQL Database Management & Analytical Queries | MySQL, Relational DB, Analytics',
        date: '2025',
        bullets: [
          'Designed normalized relational database schemas with primary/foreign key constraints and indexing.',
          'Formulated complex multi-table queries, subqueries, CTEs, and window functions (RANK, PARTITION BY).',
          'Conducted query optimization and analyzed execution plans across relational data sets.',
        ],
      },
      {
        title: 'Pandas & NumPy Data Analytics Suite | Python, Pandas, NumPy, EDA, Vectorization',
        date: '2025',
        bullets: [
          'Executed end-to-end exploratory data analysis (EDA), data cleaning, transformations, and multi-index aggregation.',
          'Applied vectorized array processing and matrix algebra for high-throughput numeric computations.',
          'Documented best practices for large dataset filtering, grouping, and statistical summaries.',
        ],
      },
      {
        title: 'Titanic Survival Prediction & Statistical EDA | Python, Scikit-Learn, Pandas, Seaborn',
        date: '2025',
        bullets: [
          'Performed statistical feature analysis, correlation heatmaps, distribution plots, and outlier detection.',
          'Implemented iterative imputation techniques and Title feature engineering to identify survival indicators.',
          'Validated predictive features against target outcomes with ROC metrics and cross-validation.',
        ],
      },
      {
        title: 'AI Resume Analyzer & Skill Gap Analytics | Python, PyMuPDF, Matplotlib, JSON',
        date: '2026',
        bullets: [
          'Extracted unstructured document text into tabular metrics and computed skill match ratios.',
          'Automated generation of dynamic data visualization charts to quantify candidate skill benchmarks.',
          'Exported structured analytical metrics for downstream business intelligence reporting.',
        ],
      },
    ],
  },
  {
    id: 'master',
    roleTitle: 'Python Full Stack Developer (Master Resume)',
    shortRole: 'Master Resume (All-Rounder)',
    badge: 'Full Stack / AI / Data Science',
    iconName: 'FileText',
    fileName: 'Gaurav_Sapkar_Resume.pdf',
    downloadPath: '/Gaurav_Sapkar_Resume.pdf',
    colorGradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    accentColor: '#f59e0b',
    summary:
      'Python Full Stack Developer and B.Tech Computer Engineering student (2026) skilled in building end-to-end web apps with Python, Django, FastAPI, and REST APIs. Comfortable across backend and front-end delivery (HTML, CSS, JavaScript), Git, and Agile workflows.',
    highlightSkills: ['Python', 'FastAPI & Django', 'React.js', 'Machine Learning', 'SQL & Pandas', 'REST APIs', 'Git'],
    technicalSkills: [
      { cat: 'Languages', val: 'Python (Advanced), SQL, JavaScript, TypeScript' },
      { cat: 'Web & Full Stack', val: 'Django, FastAPI, Flask, REST APIs, React, HTML, CSS, Vite, MUI' },
      { cat: 'ML/DL & AI', val: 'Scikit-learn, TensorFlow, PyTorch, NLP, Hugging Face Transformers, LangChain, RAG, LLMs (Gemini, OpenAI), Prompt Engineering' },
      { cat: 'Computer Vision', val: 'OpenCV, YOLOv8, Object Detection, OCR' },
      { cat: 'Data Science & Analytics', val: 'Pandas, NumPy, Matplotlib, Seaborn, EDA, Feature Engineering, Data Preprocessing' },
      { cat: 'Tools & Platforms', val: 'Git, GitHub, MySQL, Jupyter Notebook, VS Code, Linux/Bash, Agile Workflows' },
    ],
    projects: [
      {
        title: 'TaskMaster | React, TypeScript, Vite, MUI, WebRTC, Gemini Nano',
        date: '2026',
        bullets: [
          'Built a polished task planner PWA with offline support, priority labels, and dark/light themes.',
          'Engineered P2P sync via WebRTC with QR pairing and conflict-free merging.',
          'Integrated AI emoji suggestions using Chrome\'s Gemini Nano LanguageModel API.',
          'Added task sharing via links/QR codes, speech synthesis, and JSON import/export.',
        ],
      },
      {
        title: 'AI-Powered Resume Analyzer | Python, FastAPI, Gemini 2.5, PyMuPDF, Matplotlib',
        date: '2026',
        bullets: [
          'Developed backend to parse resumes into structured JSON using Gemini Flash API.',
          'Designed fuzzy skill-matching engine with curated role sets + Gemini fallback.',
          'Delivered career advisor suggestions (skill gaps, learning roadmap).',
          'Generated dynamic skill gap bar charts returned via JSON for frontend use.',
        ],
      },
      {
        title: 'AI News Anchor | Python, TensorFlow, Hugging Face, FastAPI',
        date: '2025',
        bullets: [
          'Architected personalized AI news anchor with LLM-powered summarization + TTS.',
          'Fine-tuned transformer models for classification & summarization.',
          'Deployed full app on Streamlit + Flask with multi-category news pipeline.',
        ],
      },
      {
        title: 'React + Vite Starter Template | React, Vite, ESLint, SWC/Oxc',
        date: '2025',
        bullets: [
          'Configured minimal React + Vite setup with HMR and ESLint rules.',
          'Documented integration of TypeScript + type-aware linting for production apps.',
        ],
      },
    ],
  },
];
