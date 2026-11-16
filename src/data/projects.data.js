import dashboardImg from '@/assets/dashboard.jpg';
import resumeImg from '@/assets/resume.png';
import newsImg from '@/assets/news.png';
import todoImg from '@/assets/todo.png';
import titanicImg from '@/assets/titanic.jpg';
import sqlImg from '@/assets/sql.jpg';
import pandasImg from '@/assets/pandas.jpg';

export const PROJECTS = [
  {
    id: 'product-admin-dashboard',
    title: 'Product Admin Dashboard',
    date: 'Apr 10, 2025',
    category: 'web',
    categoryLabel: 'Web & Full Stack',
    description: 'Responsive Product Admin Dashboard built with Next.js (App Router), Tailwind CSS, and Axios. Features DummyJSON authentication, route protection, product inventory tables, and performance metrics.',
    highlights: [
      'DummyJSON auth & route protection',
      'Live product inventory tables & search',
      'Performance analytics & metrics cards'
    ],
    image: dashboardImg,
    githubUrl: 'https://github.com/gauravsp1555/frontend-assignment-dashboard',
    liveUrl: 'https://frontend-assignment-dashboard-six.vercel.app',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Axios', 'REST API'],
    likes: '2,480'
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    date: 'Jun 20, 2025',
    category: 'ai',
    categoryLabel: 'AI & Machine Learning',
    description: 'An intelligent career acceleration tool that evaluates resumes using Google Gemini AI and NLP algorithms to provide ATS compatibility scoring, skill-gap analysis, and actionable roadmaps.',
    highlights: [
      'Gemini AI semantic scoring & feedback',
      'Automated skill-gap & keyword analysis',
      'Actionable career roadmap recommendations'
    ],
    image: resumeImg,
    githubUrl: 'https://github.com/gauravsp1555/AI_RESUME_ANALYZER-',
    liveUrl: 'https://github.com/gauravsp1555/AI_RESUME_ANALYZER-',
    tags: ['Gemini AI', 'Python', 'FastAPI', 'NLP', 'Streamlit'],
    likes: '5,820'
  },
  {
    id: 'ai-news-anchor',
    title: 'AI Virtual News Anchor',
    date: 'Aug 15, 2025',
    category: 'ai',
    categoryLabel: 'AI & Machine Learning',
    description: 'Automated video broadcast system powered by AI that extracts and summarizes news articles with LLMs, generating life-like news broadcasts with Text-To-Speech (TTS) audio synthesis.',
    highlights: [
      'LLM-driven article summarization pipeline',
      'Neural Text-To-Speech (TTS) voice generation',
      'Video timeline assembly & broadcasting'
    ],
    image: newsImg,
    githubUrl: 'https://github.com/gauravsp1555/AI_New_Anchor',
    liveUrl: 'https://github.com/gauravsp1555/AI_New_Anchor',
    tags: ['Python', 'TTS', 'Video Synthesis', 'Hugging Face', 'LLM'],
    likes: '4,310'
  },
  {
    id: 'react-todo-app',
    title: 'To‑Do App – React + Hooks',
    date: 'Oct 12, 2025',
    category: 'web',
    categoryLabel: 'Web & Full Stack',
    description: 'A functional, aesthetic productivity application crafted with modern React 19, TypeScript, and custom state hooks for organizing, tracking, and prioritizing daily workflows efficiently.',
    highlights: [
      'Custom React 19 state management hooks',
      'Status filtering, task priority & persistence',
      'Fluid transitions & accessible keyboard controls'
    ],
    image: todoImg,
    githubUrl: 'https://github.com/gauravsp1555/React-Todo-App',
    liveUrl: 'https://github.com/gauravsp1555/React-Todo-App',
    tags: ['React 19', 'TypeScript', 'Hooks', 'CSS Modules'],
    likes: '3,150'
  },
  {
    id: 'titanic-ml-classification',
    title: 'Titanic Survival Prediction (ML)',
    date: 'Dec 5, 2025',
    category: 'ai',
    categoryLabel: 'Machine Learning',
    description: 'End-to-end Machine Learning classification pipeline predicting passenger survival rates using Random Forest and Logistic Regression with extensive feature engineering and cross-validation.',
    highlights: [
      'Random Forest & Logistic Regression models',
      'Missing-value imputation & Title feature engineering',
      'ROC-AUC curve evaluation & hyperparameter tuning'
    ],
    image: titanicImg,
    githubUrl: 'https://github.com/gauravsp1555/titanic-classification-random-forest',
    liveUrl: 'https://github.com/gauravsp1555/titanic-classification-random-forest',
    tags: ['Scikit-Learn', 'Python', 'Random Forest', 'EDA', 'ROC-AUC'],
    likes: '6,490'
  },
  {
    id: 'sql-database-management',
    title: 'SQL Database Management & Queries',
    date: 'Jan 22, 2026',
    category: 'data',
    categoryLabel: 'Data Science & SQL',
    description: 'Production-ready relational database architecture featuring complex multi-table joins, subqueries, B-tree indexing strategies, window functions, and schema optimization for analytical pipelines.',
    highlights: [
      'Multi-table relational schema & foreign keys',
      'Subqueries, CTEs & window analytical functions',
      'B-Tree indexing & query execution optimization'
    ],
    image: sqlImg,
    githubUrl: 'https://github.com/gauravsp1555/SQL-',
    liveUrl: 'https://github.com/gauravsp1555/SQL-',
    tags: ['SQL', 'MySQL', 'Relational DB', 'Analytics', 'Indexing'],
    likes: '8,240'
  },
  {
    id: 'pandas-data-analytics',
    title: 'Pandas Data Analysis & Manipulation',
    date: 'Mar 10, 2026',
    category: 'data',
    categoryLabel: 'Data Science & SQL',
    description: 'Comprehensive data science workflows covering exploratory data analysis (EDA), data cleaning, outlier detection, filtering, multi-index grouping, and aggregation across massive datasets.',
    highlights: [
      'Exploratory Data Analysis (EDA) pipelines',
      'Missing data cleansing & outlier imputation',
      'Multi-index aggregation & pivot transforms'
    ],
    image: pandasImg,
    githubUrl: 'https://github.com/gauravsp1555/Pandas_Notes-by_gaurav-',
    liveUrl: 'https://github.com/gauravsp1555/Pandas_Notes-by_gaurav-',
    tags: ['Pandas', 'Python', 'Data Science', 'EDA', 'Cleaning'],
    likes: '11,820'
  },
  {
    id: 'numpy-numerical-computing',
    title: 'NumPy Numerical Computing Suite',
    date: 'Apr 28, 2026',
    category: 'data',
    categoryLabel: 'Data Science & Python',
    description: 'High-performance numerical analysis suite leveraging multi-dimensional N-D array operations, vectorized broadcasting, linear matrix algebra, and benchmarked mathematical calculations.',
    highlights: [
      'N-Dimensional array broadcasting & slicing',
      'Linear algebra, dot products & matrix inverses',
      'Vectorized computation performance benchmarking'
    ],
    image: pandasImg,
    githubUrl: 'https://github.com/gauravsp1555/NUMPY',
    liveUrl: 'https://github.com/gauravsp1555/NUMPY',
    tags: ['NumPy', 'Python', 'Vectorization', 'Arrays', 'Math'],
    likes: '9,750'
  },
  {
    id: 'matplotlib-data-viz',
    title: 'Matplotlib Data Visualization',
    date: 'Jun 14, 2026',
    category: 'data',
    categoryLabel: 'Data Science & Viz',
    description: 'Advanced statistical graphics suite utilizing Matplotlib and Seaborn for multi-panel subplots, kernel density distributions, heatmap correlations, and publication-ready exploratory figures.',
    highlights: [
      'Multi-panel grid figures & shared axes subplots',
      'Correlation heatmaps & bivariate distributions',
      'Publication-ready styling & color palettes'
    ],
    image: titanicImg,
    githubUrl: 'https://github.com/gauravsp1555/Matplotlib',
    liveUrl: 'https://github.com/gauravsp1555/Matplotlib',
    tags: ['Matplotlib', 'Seaborn', 'Python', 'Charts', 'Data Viz'],
    likes: '14,320'
  },
  {
    id: 'my-portfolio-3d',
    title: 'Modern 3D Interactive Portfolio',
    date: 'Aug 5, 2026',
    category: 'web',
    categoryLabel: 'Web & WebGL',
    description: 'Personal portfolio web application powered by Three.js WebGL particle stars, dark/light theme switching, and an interactive horizontal spring-physics motion timeline.',
    highlights: [
      'Three.js WebGL procedural galaxy particles',
      'Interactive spring motion horizontal timeline',
      'Dynamic Dark & Light mode theme system'
    ],
    image: dashboardImg,
    githubUrl: 'https://github.com/gauravsp1555/My-Portfolio',
    liveUrl: 'https://gauravsp1555.github.io/',
    tags: ['React 19', 'Three.js', 'Motion', 'WebGL', 'Vite'],
    likes: '27,130'
  }
];
