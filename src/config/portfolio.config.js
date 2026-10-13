/**
 * Portfolio Configuration & Global Metadata
 * Central source of truth for personal information, social links, and external endpoints.
 */

export const PORTFOLIO_CONFIG = {
  profile: {
    name: 'Gaurav Prakash Sapkar',
    shortName: 'Gaurav',
    brand: 'Gaurav.ai',
    title: 'Full Stack Engineer | Python + React Developer',
    headline: 'Hi, I am Gaurav',
    badgeText: 'Welcome to Logic world',
    bio: 'I am a passionate Computer Engineering student in my final year, specializing in software development, web applications, and data science. I love building responsive user interfaces and robust backends to solve real-world problems.',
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
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'resume', label: 'Resumes' },
    { id: 'contact', label: 'Contact' },
  ],
};
