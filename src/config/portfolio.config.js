/**
 * Portfolio Configuration & Global Metadata
 * Central source of truth for personal information, social links, and external endpoints.
 */

export const PORTFOLIO_CONFIG = {
  profile: {
    name: 'Gaurav Prakash Sapkar',
    shortName: 'Gaurav Sapkar',
    monogram: 'GS',
    brand: 'Gaurav Sapkar',
    role: 'Full Stack & Applied AI Engineer',
    title:
      'Building production web applications with React, TypeScript, and Next.js alongside FastAPI backends, RAG workflows, and data pipelines.',
    headline: 'Systems-minded Full Stack & Applied AI Engineer.',
    availabilityText: 'Open to Software & AI/ML Roles',
    bio: 'Computer Engineering graduate (B.Tech 2026) focused on shipping full-stack web software, Python microservices, and applied machine learning pipelines. My work spans TypeScript/React interfaces, REST API design in FastAPI and Django, and exploratory analytics across SQL and Python.',
    location: 'Pune, Maharashtra, India',
    email: 'gauravsapkar75@gmail.com',
    phone: '+91 9764682109',
    resumeFileName: 'Gaurav_Sapkar_Resume.pdf',
    resumePath: '/Gaurav_Sapkar_Resume.pdf',
    resumes: {
      web: '/Gaurav_Sapkar_Resume_Web.pdf',
      ai: '/Gaurav_Sapkar_Resume_AI.pdf',
      data: '/Gaurav_Sapkar_Resume_Data.pdf',
      master: '/Gaurav_Sapkar_Resume.pdf',
    },
  },

  socials: {
    github: 'https://github.com/gauravsp1555',
    linkedin: 'https://www.linkedin.com/in/gaurav-sapkarofficial',
    emailMailto: 'mailto:gauravsapkar75@gmail.com',
  },

  endpoints: {
    // FormSubmit endpoint for contact form inquiries
    contactSubmissionUrl: 'https://formsubmit.co/ajax/gauravsapkar75@gmail.com',
    // Direct form fallback URL
    contactFormActionUrl: 'https://formsubmit.co/gauravsapkar75@gmail.com',
    // Formspree CV download tracking webhook
    cvDownloadNotificationUrl: 'https://formspree.io/f/xyzkqypq',
  },

  navLinks: [
    { id: 'projects', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'about', label: 'Stack' },
    { id: 'resume', label: 'Resumes' },
    { id: 'contact', label: 'Contact' },
  ],
};
