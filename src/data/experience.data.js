import qspiderImg from '@/assets/qspider.jpg';
import sureTrustImg from '@/assets/sure.jpg';

export const EXPERIENCES = [
  {
    id: 'tech-tech',
    company: 'Tech Tech',
    companyFull: 'Tech Tech IT Services',
    type: 'Present Internship',
    duration: 'June 2025 – Present',
    durationDetail: 'Active',
    location: 'India · On-site',
    link: 'https://www.techtech.in/',
    logoImage: null,
    logoType: 'techtech-svg',
    role: 'Application Intern',
    descriptionList: [
      'Assist in testing and monitoring software applications to ensure smooth performance.',
      'Provide basic technical support to users and help resolve application-related issues.',
      'Document bugs, errors, and system issues, and report them to the development team.',
      'Support application installation, configuration, and maintenance activities.'
    ],
    skills: ['Software Testing', 'Technical Support', 'Bug Tracking', 'App Configuration', 'Maintenance']
  },
  {
    id: 'qspiders',
    company: 'QSpiders',
    companyFull: 'QSpiders - Software Testing Training Institute',
    type: 'Completed Internship',
    duration: 'Feb 2026 – Jun 2026',
    durationDetail: '5 mos',
    location: 'Pune Magarpatta IT Park · On-site',
    link: 'https://www.qspiders.com/',
    logoImage: qspiderImg,
    logoType: 'image',
    role: 'Full Stack Developer With Data Analytics',
    description: 'Full stack development with React frontend, backend microservices, and data analytics workflows.',
    skills: ['React.js', 'Python', 'Data Science', 'SQL', 'Software Testing', 'REST APIs']
  },
  {
    id: 'sure-trust',
    company: 'SURE Trust',
    companyFull: 'SURE Trust (AICTE Approved)',
    type: 'Completed Internship',
    duration: 'Nov 2025 – Apr 2026',
    durationDetail: '6 mos',
    location: 'India · Remote',
    link: 'https://www.suretrustforruralyouth.com/',
    logoImage: sureTrustImg,
    logoType: 'image',
    role: 'Artificial Intelligence & Machine Learning',
    description: 'Python programming, exploratory data analysis (EDA), ML workflows, and project management tasks.',
    skills: ['Python', 'Machine Learning', 'Data Analysis', 'NumPy', 'Pandas', 'Scikit-Learn']
  },
  {
    id: 'nik-enterprises',
    company: 'NIK Enterprises Limited',
    companyFull: 'NIK Enterprises Limited',
    type: 'Completed Internship',
    duration: 'Aug 2022 – Oct 2022',
    durationDetail: '3 mos',
    location: 'Jalgaon, Maharashtra, India · On-site',
    link: null,
    logoImage: null,
    logoType: 'initials',
    role: 'Junior Frontend Developer',
    description: 'Developed Result Management System using MySQL, HTML, CSS, JS, PHP.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL', 'UI/UX Design']
  }
];
