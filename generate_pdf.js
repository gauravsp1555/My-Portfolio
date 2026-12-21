import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

const doc = new PDFDocument({
  size: "A4",
  margins: {
    top: 26,
    bottom: 22,
    left: 40,
    right: 40,
  },
});

const outputPath = path.resolve("public/Gaurav_Sapkar_Resume.pdf");
const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

const PAGE_LEFT = 42;
const CONTENT_WIDTH = 595.28 - PAGE_LEFT * 2; // A4 width minus margins
const INK = "#111618";
const SECONDARY = "#3E484E";
const ACCENT = "#1D4ED8";
const RULE = "#CBD2D9";

const drawSectionHeading = (title) => {
  doc.moveDown(0.4);
  doc.font("Helvetica-Bold").fontSize(10.2).fillColor(INK).text(title, PAGE_LEFT, doc.y);
  const lineY = doc.y + 1.5;
  doc.strokeColor(RULE).lineWidth(0.75).moveTo(PAGE_LEFT, lineY).lineTo(PAGE_LEFT + CONTENT_WIDTH, lineY).stroke();
  doc.y = lineY + 4;
};

const drawRowHeader = (title, rightText, subtitle = null) => {
  const startY = doc.y;
  const rightWidth = 170;
  const titleWidth = CONTENT_WIDTH - rightWidth - 8;

  doc.font("Helvetica-Bold").fontSize(9.2).fillColor(INK).text(title, PAGE_LEFT, startY, {
    width: titleWidth,
  });
  const afterTitleY = doc.y;

  doc.font("Helvetica").fontSize(8.4).fillColor(SECONDARY).text(
    rightText,
    PAGE_LEFT + CONTENT_WIDTH - rightWidth,
    startY,
    { width: rightWidth, align: "right" }
  );
  const afterRightY = doc.y;

  doc.y = Math.max(afterTitleY, afterRightY);

  if (subtitle) {
    doc.font("Helvetica-Oblique").fontSize(8.5).fillColor(SECONDARY).text(subtitle, PAGE_LEFT, doc.y + 1, {
      width: CONTENT_WIDTH,
    });
  }
  doc.y += 2;
};

const drawBullet = (text) => {
  doc.font("Helvetica").fontSize(8.3).fillColor("#22292F").text("•  " + text, PAGE_LEFT + 8, doc.y, {
    width: CONTENT_WIDTH - 8,
    lineGap: 1.2,
  });
  doc.y += 1.5;
};

// Header
doc.font("Helvetica-Bold").fontSize(18.5).fillColor(INK).text("Gaurav Prakash Sapkar", PAGE_LEFT, 26, {
  width: CONTENT_WIDTH,
  align: "center",
});
doc.moveDown(0.15);
doc.font("Helvetica").fontSize(8.3).fillColor(ACCENT).text(
  "Python Full Stack Developer  |  React  |  Applied AI & ML",
  PAGE_LEFT,
  doc.y,
  { width: CONTENT_WIDTH, align: "center" }
);
doc.moveDown(0.15);
doc.font("Helvetica").fontSize(8).fillColor(SECONDARY).text(
  "+91 97646 82109  ·  gauravsapkar75@gmail.com  ·  linkedin.com/in/gaurav-sapkarofficial  ·  github.com/gauravsp1555  ·  Pune, India",
  PAGE_LEFT,
  doc.y,
  { width: CONTENT_WIDTH, align: "center" }
);

// Professional Summary
drawSectionHeading("Professional Summary");
doc.font("Helvetica").fontSize(8.4).fillColor("#22292F").text(
  "Python Full Stack Developer and B.Tech Computer Engineering student (2026) skilled in building end-to-end web applications with Python, Django, FastAPI, REST APIs, and React. Hands-on experience across application testing, SQL analytics, and applied AI/ML pipelines using Git and Agile workflows.",
  PAGE_LEFT,
  doc.y,
  { width: CONTENT_WIDTH, lineGap: 1.6 }
);

// Education
drawSectionHeading("Education");
const educations = [
  {
    inst: "J.T. Mahajan College of Engineering & Technology, Jalgaon",
    degree: "B.Tech in Computer Engineering",
    date: "2023 – 2026",
  },
  {
    inst: "QSpiders — Software Testing Training Institute, Pune Magarpatta IT Park",
    degree: "Full Stack Developer with Data Analytics (Training)",
    date: "Feb 2026 – Jun 2026",
  },
  {
    inst: "Government Polytechnic, Jalgaon",
    degree: "Diploma in Computer Engineering — 73.66%",
    date: "2021 – 2023",
  },
  {
    inst: "Kusumtai Madhukarrav Chaudhary School, Faizpur",
    degree: "SSC (10th Standard) — 84.20%",
    date: "2017 – 2018",
  },
];
educations.forEach((edu) => {
  drawRowHeader(edu.inst, edu.date, edu.degree);
  doc.y += 2;
});

// Experience
drawSectionHeading("Experience");

drawRowHeader("Application Intern — Tech Tech IT Services", "Jun 2025 – Dec 2026 · On-site");
[
  "Assist in developing responsive web applications using React JS.",
  "Support mobile app development using React Native.",
  "Work closely with the development team to implement UI/UX designs and write clean, reusable code.",
  "Debug and troubleshoot application issues, participate in code reviews, and stay updated with industry trends.",
].forEach(drawBullet);
doc.y += 4;

drawRowHeader("Junior Frontend Developer Trainee — Tek Pyramids Inc (Full-time)", "Feb 2026 – Jul 2026 · Pune, On-site");
[
  "Full-time Junior Frontend Developer Trainee role focused on web application development.",
].forEach(drawBullet);
doc.y += 4;

drawRowHeader("Artificial Intelligence & Machine Learning Intern — SURE Trust (AICTE Approved)", "Nov 2025 – Apr 2026 · Remote");
[
  "Built ML pipelines (Scikit-learn, TensorFlow/Keras, Hugging Face) and automated SQL/EDA workflows, reducing manual effort by 60% with structured dashboards and reports.",
].forEach(drawBullet);
doc.y += 4;

drawRowHeader("Junior Frontend Developer — NIK Enterprises Limited", "Aug 2022 – Oct 2022 · Jalgaon, On-site");
[
  "Developed a Result Management System using HTML, CSS, JavaScript, PHP, and MySQL.",
].forEach(drawBullet);

// Technical Projects
drawSectionHeading("Technical Projects");

drawRowHeader("AI-Powered Resume Analyzer | Python, FastAPI, Gemini 2.5, PyMuPDF, Matplotlib", "2026");
[
  "Developed FastAPI backend to parse PDF resumes into structured JSON using Gemini Flash API.",
  "Built fuzzy skill-matching engine with curated role sets, Gemini fallback, and skill-gap roadmap feedback.",
  "Generated dynamic skill-gap bar charts returned via JSON for frontend rendering.",
].forEach(drawBullet);
doc.y += 3.5;

drawRowHeader("TaskMaster — To-Do App | React, TypeScript, Vite, MUI, WebRTC, Gemini Nano", "2026");
[
  "Built an offline-ready task planner PWA with priority labels, dark/light themes, and JSON import/export.",
  "Engineered P2P sync via WebRTC with QR pairing, conflict-free merging, and Chrome Gemini Nano suggestions.",
].forEach(drawBullet);
doc.y += 3.5;

drawRowHeader("AI News Anchor | Python, TensorFlow, Hugging Face, FastAPI", "2025");
[
  "Architected personalized AI news anchor with LLM summarization, text-to-speech, and multi-category pipeline.",
  "Fine-tuned transformer models for classification and summarization; deployed with Streamlit and Flask.",
].forEach(drawBullet);

// Technical Skills
drawSectionHeading("Technical Skills");
const skills = [
  ["Languages", "Python (Advanced), SQL, JavaScript, TypeScript"],
  ["Web & Full Stack", "Django, FastAPI, Flask, REST APIs, React, HTML, CSS, Vite, MUI"],
  ["ML/DL & AI", "Scikit-learn, TensorFlow, PyTorch, NLP, Hugging Face, LangChain, RAG, LLMs (Gemini, OpenAI)"],
  ["Computer Vision", "OpenCV, YOLOv8, Object Detection, OCR"],
  ["Data & Analytics", "Pandas, NumPy, Matplotlib, Seaborn, EDA, Feature Engineering, Data Preprocessing"],
  ["Tools & Platforms", "Git, GitHub, MySQL, Jupyter Notebook, VS Code, Linux/Bash, Agile Workflows"],
];
skills.forEach(([cat, val]) => {
  doc.font("Helvetica-Bold").fontSize(8.3).fillColor(INK).text(`${cat}: `, PAGE_LEFT, doc.y, {
    width: CONTENT_WIDTH,
    continued: true,
  });
  doc.font("Helvetica").fillColor("#22292F").text(val);
  doc.y += 2;
});

// Certifications & Achievements
drawSectionHeading("Certifications & Achievements");
[
  "Anthropic Education — Claude Code 101 (Sep 2026), Claude Platform 101 (Sep 2026), Claude Code in Action (Sep 2026), Intro to Claude Cowork (Sep 2026)",
  "Python Programming — Google for Education Certifications & HCL GUVI (ID: 87003kwN17L0O5607C)",
  "Web Developer Certification — Skill India (under Maha-Jyoti, Government of Maharashtra)",
  "Python Coder & Code Forker Badges — Kaggle.com  ·  National Hackathon Participant — GHR Hack 1.0, IIC",
].forEach(drawBullet);

doc.end();
stream.on("finish", () => {
  console.log("Single-page PDF generated successfully:", outputPath);
});
