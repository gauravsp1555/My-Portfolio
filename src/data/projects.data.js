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
    category: 'web',
    description: 'A responsive Product Admin Dashboard built with Next.js (App Router), Tailwind CSS, and Axios. Features DummyJSON authentication, route protection, product inventory tables, and performance metrics.',
    image: dashboardImg,
    githubUrl: 'https://github.com/gauravsp1555/frontend-assignment-dashboard',
    liveUrl: 'https://frontend-assignment-dashboard-six.vercel.app',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Axios', 'REST API']
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    category: 'ai',
    description: 'An intelligent tool that analyzes resumes using AI to provide insights, scoring, skill-gap analysis, and actionable career roadmap improvement suggestions.',
    image: resumeImg,
    githubUrl: 'https://github.com/gauravsp1555/AI_RESUME_ANALYZER-',
    liveUrl: 'https://github.com/gauravsp1555/AI_RESUME_ANALYZER-',
    tags: ['AI', 'Python', 'NLP', 'FastAPI', 'Gemini AI']
  },
  {
    id: 'ai-news-anchor',
    title: 'AI News Anchor',
    category: 'ai',
    description: 'A virtual news anchor application powered by AI that synthesizes news articles into video presentations with LLM summarization and Text-To-Speech (TTS).',
    image: newsImg,
    githubUrl: 'https://github.com/gauravsp1555/AI_New_Anchor',
    liveUrl: 'https://github.com/gauravsp1555/AI_New_Anchor',
    tags: ['AI', 'Python', 'Video Synthesis', 'Hugging Face', 'TTS']
  },
  {
    id: 'react-todo-app',
    title: 'To‑Do App – React + Hooks',
    category: 'web',
    description: 'A functional, aesthetic To-Do list application built with React, TypeScript, and Hooks for managing daily tasks and productivity efficiently.',
    image: todoImg,
    githubUrl: 'https://github.com/gauravsp1555/React-Todo-App',
    liveUrl: 'https://github.com/gauravsp1555/React-Todo-App',
    tags: ['React', 'TypeScript', 'Hooks', 'CSS']
  },
  {
    id: 'titanic-ml-classification',
    title: 'Titanic Survival Prediction (ML)',
    category: 'ai',
    description: 'End-to-end Machine Learning pipeline using Random Forest and Logistic Regression with extensive missing-value imputation, Title feature engineering, and ROC evaluation.',
    image: titanicImg,
    githubUrl: 'https://github.com/gauravsp1555/titanic-classification-random-forest',
    liveUrl: 'https://github.com/gauravsp1555/titanic-classification-random-forest',
    tags: ['Machine Learning', 'Python', 'Scikit-Learn', 'Random Forest', 'EDA']
  },
  {
    id: 'sql-database-management',
    title: 'SQL Database Management & Queries',
    category: 'data',
    description: 'Practical relational database design, complex multi-table joins, subqueries, indexing, window functions, and schema architecture for analytical workflows.',
    image: sqlImg,
    githubUrl: 'https://github.com/gauravsp1555/SQL-',
    liveUrl: 'https://github.com/gauravsp1555/SQL-',
    tags: ['SQL', 'MySQL', 'Database Design', 'Relational DB', 'Analytics']
  },
  {
    id: 'pandas-data-analytics',
    title: 'Pandas Data Analysis & Manipulation',
    category: 'data',
    description: 'Comprehensive data science workflows covering exploratory data analysis (EDA), data cleaning, filtering, transformations, and aggregation with Pandas.',
    image: pandasImg,
    githubUrl: 'https://github.com/gauravsp1555/Pandas_Notes-by_gaurav-',
    liveUrl: 'https://github.com/gauravsp1555/Pandas_Notes-by_gaurav-',
    tags: ['Pandas', 'Python', 'Data Science', 'EDA', 'Data Cleaning']
  },
  {
    id: 'numpy-numerical-computing',
    title: 'NumPy Numerical Computing Suite',
    category: 'data',
    description: 'Core numerical analysis, multi-dimensional array processing, matrix algebra, broadcasting, and high-performance mathematical operations in Python.',
    image: pandasImg,
    githubUrl: 'https://github.com/gauravsp1555/NUMPY',
    liveUrl: 'https://github.com/gauravsp1555/NUMPY',
    tags: ['NumPy', 'Python', 'Mathematics', 'Vectorization', 'Arrays']
  },
  {
    id: 'matplotlib-data-viz',
    title: 'Matplotlib Data Visualization',
    category: 'data',
    description: 'Advanced statistical data visualizations, customized plots, subplots, distribution charts, and exploratory graphics using Matplotlib and Seaborn.',
    image: titanicImg,
    githubUrl: 'https://github.com/gauravsp1555/Matplotlib',
    liveUrl: 'https://github.com/gauravsp1555/Matplotlib',
    tags: ['Matplotlib', 'Python', 'Data Visualization', 'Seaborn', 'Charts']
  },
  {
    id: 'my-portfolio-3d',
    title: 'Modern 3D Interactive Portfolio',
    category: 'web',
    description: 'High-performance personal portfolio web app featuring a custom Three.js WebGL galaxy starfield, dynamic dark/light theme switching, and interactive canvas particles.',
    image: dashboardImg,
    githubUrl: 'https://github.com/gauravsp1555/My-Portfolio',
    liveUrl: 'https://gauravsp1555.github.io/',
    tags: ['React 19', 'Three.js', 'Vite', 'Vanilla CSS', 'WebGL']
  }
];
