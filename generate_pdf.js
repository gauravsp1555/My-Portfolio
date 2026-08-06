import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

const doc = new PDFDocument({
  size: 'A4',
  margins: {
    top: 40,
    bottom: 40,
    left: 45,
    right: 45
  }
});

const outputPath = path.resolve('public/Gaurav_Sapkar_Resume.pdf');
doc.pipe(fs.createWriteStream(outputPath));

// Helper: Horizontal Line
const drawLine = () => {
  doc.moveDown(0.3);
  doc.strokeColor('#cccccc')
     .lineWidth(1)
     .moveTo(45, doc.y)
     .lineTo(550, doc.y)
     .stroke();
  doc.moveDown(0.5);
};

// Header
doc.fillColor('#000000')
   .font('Helvetica-Bold')
   .fontSize(22)
   .text('Gaurav Prakash Sapkar', { align: 'center' });

doc.moveDown(0.2);

doc.font('Helvetica')
   .fontSize(9)
   .fillColor('#333333')
   .text('+91 9764682109 | gauravsapkar75@gmail.com | linkedin.com/in/gauravsapkarofficial | github.com/gauravsp1555 | Pune, Maharashtra, India', { align: 'center' });

doc.moveDown(1);

// Section: Professional Summary
doc.font('Helvetica-Bold').fontSize(12).fillColor('#000000').text('Professional Summary');
drawLine();
doc.font('Helvetica').fontSize(9.5).fillColor('#222222').lineGap(2)
   .text('Python Full Stack Developer and B.Tech Computer Engineering student (2026) skilled in building end-to-end web apps with Python, Django, FastAPI, and REST APIs. Comfortable across backend and front-end delivery (HTML, CSS, JavaScript), Git, and Agile workflows.');

doc.moveDown(1);

// Section: Education
doc.font('Helvetica-Bold').fontSize(12).fillColor('#000000').text('Education');
drawLine();

const educations = [
  {
    inst: 'J.T. Mahajan College of Engineering & Technology',
    loc: 'Jalgaon, MH',
    degree: 'B.Tech in Computer Engineering — CGPA: 7.77',
    date: '2023 - 2026'
  },
  {
    inst: 'Government Polytechnic, Jalgaon',
    loc: 'Jalgaon, MH',
    degree: 'Diploma in Computer Engineering — 73.66%',
    date: '2021 - 2023'
  },
  {
    inst: 'Kusumtai Madhukarrav Chaudhary School, Faizpur',
    loc: 'Faizpur, MH',
    degree: 'SSC (10th Standard) — 84.20%',
    date: '2017 - 2018'
  }
];

educations.forEach(edu => {
  const startY = doc.y;
  doc.font('Helvetica-Bold').fontSize(10).fillColor('#000000').text(edu.inst, 45, startY);
  doc.font('Helvetica').fontSize(9.5).fillColor('#444444').text(edu.loc, 45, startY, { align: 'right', width: 505 });
  doc.font('Helvetica-Oblique').fontSize(9.5).fillColor('#333333').text(edu.degree, 45, doc.y + 2);
  doc.font('Helvetica').fontSize(9.5).fillColor('#444444').text(edu.date, 45, doc.y - 11, { align: 'right', width: 505 });
  doc.moveDown(0.6);
});

doc.moveDown(0.4);

// Section: Experience
doc.font('Helvetica-Bold').fontSize(12).fillColor('#000000').text('Experience');
drawLine();

// Job 1
let yVal = doc.y;
doc.font('Helvetica-Bold').fontSize(10).fillColor('#000000').text('Application Trainee Intern – Tech Tech IT Services', 45, yVal);
doc.font('Helvetica').fontSize(9.5).fillColor('#444444').text('Pune, Maharashtra On-Site | 2026 - Present', 45, yVal, { align: 'right', width: 505 });
doc.moveDown(0.2);
const exp1 = [
  'Supported application development, testing, and debugging in a structured internship program.',
  'Documented issues and resolutions in structured reports for team review.',
  'Led task allocation for the Karyah app across Frontend, Backend, and Database teams.',
  'Coordinated with QA engineers to track milestones and ensure on-time delivery.'
];
exp1.forEach(bullet => {
  doc.font('Helvetica').fontSize(9).fillColor('#222222').text('•  ' + bullet, 55, doc.y, { width: 495 });
  doc.moveDown(0.15);
});

doc.moveDown(0.5);

// Job 2
yVal = doc.y;
doc.font('Helvetica-Bold').fontSize(10).fillColor('#000000').text('Artificial Intelligence & Machine Learning Intern – SURE Trust (AICTE Approved)', 45, yVal, { width: 350 });
doc.font('Helvetica').fontSize(9.5).fillColor('#444444').text('Remote | 2024 - 2025', 45, yVal, { align: 'right', width: 505 });
doc.moveDown(0.2);
const exp2 = [
  'Built ML pipelines (Scikit-learn, TensorFlow/Keras, Hugging Face) and automated SQL/EDA/deployment workflows, reducing manual effort by 60% while ensuring operational excellence with dashboards, runbooks, and audit-ready reports.'
];
exp2.forEach(bullet => {
  doc.font('Helvetica').fontSize(9).fillColor('#222222').text('•  ' + bullet, 55, doc.y, { width: 495 });
  doc.moveDown(0.15);
});

doc.moveDown(0.8);

// Section: Technical Projects
doc.font('Helvetica-Bold').fontSize(12).fillColor('#000000').text('Technical Projects');
drawLine();

const projects = [
  {
    title: 'TaskMaster | React, TypeScript, Vite, MUI, WebRTC, Gemini Nano',
    date: '2026',
    bullets: [
      'Built a polished task planner PWA with offline support, priority labels, and dark/light themes.',
      'Engineered P2P sync via WebRTC with QR pairing and conflict-free merging.',
      'Integrated AI emoji suggestions using Chrome\'s Gemini Nano LanguageModel API.',
      'Added task sharing via links/QR codes, speech synthesis, and JSON import/export.'
    ]
  },
  {
    title: 'AI-Powered Resume Analyzer | Python, FastAPI, Gemini 2.5, PyMuPDF, Matplotlib',
    date: '2026',
    bullets: [
      'Developed backend to parse resumes into structured JSON using Gemini Flash API.',
      'Designed fuzzy skill-matching engine with curated role sets + Gemini fallback.',
      'Delivered career advisor suggestions (skill gaps, learning roadmap).',
      'Generated dynamic skill gap bar charts returned via JSON for frontend use.'
    ]
  },
  {
    title: 'AI News Anchor | Python, TensorFlow, Hugging Face, FastAPI',
    date: '2025',
    bullets: [
      'Architected personalized AI news anchor with LLM-powered summarization + TTS.',
      'Fine-tuned transformer models for classification & summarization.',
      'Deployed full app on Streamlit + Flask with multi-category news pipeline.'
    ]
  },
  {
    title: 'React + Vite Starter Template | React, Vite, ESLint, SWC/Oxc',
    date: '2025',
    bullets: [
      'Configured minimal React + Vite setup with HMR and ESLint rules.',
      'Documented integration of TypeScript + type-aware linting for production apps.'
    ]
  }
];

projects.forEach(proj => {
  const pY = doc.y;
  doc.font('Helvetica-Bold').fontSize(10).fillColor('#000000').text(proj.title, 45, pY, { width: 440 });
  doc.font('Helvetica').fontSize(9.5).fillColor('#444444').text(proj.date, 45, pY, { align: 'right', width: 505 });
  doc.moveDown(0.2);
  proj.bullets.forEach(bullet => {
    doc.font('Helvetica').fontSize(9).fillColor('#222222').text('•  ' + bullet, 55, doc.y, { width: 495 });
    doc.moveDown(0.15);
  });
  doc.moveDown(0.4);
});

doc.moveDown(0.4);

// Section: Technical Skills
doc.font('Helvetica-Bold').fontSize(12).fillColor('#000000').text('Technical Skills');
drawLine();

const skills = [
  { cat: 'Languages', val: 'Python (Advanced), SQL, JavaScript, TypeScript' },
  { cat: 'Web & Full Stack', val: 'Django, FastAPI, Flask, REST APIs, React, HTML, CSS, Vite, MUI' },
  { cat: 'ML/DL & AI', val: 'Scikit-learn, TensorFlow, PyTorch, NLP, Hugging Face Transformers, LangChain, RAG, LLMs (Gemini, OpenAI), Prompt Engineering' },
  { cat: 'Computer Vision', val: 'OpenCV, YOLOv8, Object Detection, OCR' },
  { cat: 'Data Science & Analytics', val: 'Pandas, NumPy, Matplotlib, Seaborn, EDA, Feature Engineering, Data Preprocessing' },
  { cat: 'Tools & Platforms', val: 'Git, GitHub, MySQL, Jupyter Notebook, VS Code, Linux/Bash, Agile Workflows' }
];

skills.forEach(skill => {
  doc.font('Helvetica-Bold').fontSize(9.5).fillColor('#000000').text(skill.cat + ': ', { continued: true })
     .font('Helvetica').fillColor('#222222').text(skill.val);
  doc.moveDown(0.2);
});

doc.moveDown(0.8);

// Section: Certifications & Achievements
doc.font('Helvetica-Bold').fontSize(12).fillColor('#000000').text('Certifications & Achievements');
drawLine();

const certs = [
  'Python Programming – Google for Education Certifications & HCL GUVI',
  'Web Developer Certification – Skill India (under Maha-Jyoti, Government of Maharashtra)',
  'Python Coder & Code Forker Badge – Kaggle.com',
  'National Level Hackathon Participant – GHR Hack 1.0, Institution\'s Innovation Council (IIC)'
];

certs.forEach(cert => {
  doc.font('Helvetica').fontSize(9).fillColor('#222222').text('•  ' + cert, 55, doc.y, { width: 495 });
  doc.moveDown(0.15);
});

doc.end();
console.log('PDF Generated successfully!');
