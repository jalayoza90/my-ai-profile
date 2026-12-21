export interface NavigationItem {
  id: string;
  label: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
}

export interface ExperienceEntry {
  company: string;
  title: string;
  period: string;
  location?: string;
  responsibilities: string[];
  technologies: string[];
}

export interface PortfolioProject {
  title: string;
  descriptor: string;
  url?: string;
  role: string;
  duration: string;
  teamSize?: string;
  summary: string;
  technologies: string[];
  highlights: string[];
}

export const navigationItems: NavigationItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'core',
    label: 'Core skills',
    skills: [
      'Technical Leadership',
      'Full-Stack Development',
      'Software Architecture',
      'API Design & Integration',
      'Code Reviews',
      'Developer Mentoring',
      'Performance Optimization',
      'AI-Assisted Development',
      'Agile / Scrum',
    ],
  },
  {
    id: 'ai',
    label: 'AI tools',
    skills: ['GitHub Copilot', 'Claude', 'ChatGPT', 'Claude Code', 'AI-assisted workflows'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      'Angular',
      'TypeScript',
      'PHP',
      'React',
      'JavaScript',
      'RxJS',
      'HTML5',
      'CSS3',
      'Angular Material',
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: ['Node.js', 'Express.js', 'PHP', 'Python', 'REST APIs'],
  },
  {
    id: 'databases',
    label: 'Databases',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL Server'],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    skills: ['Azure DevOps', 'Git', 'Docker', 'CI/CD', 'AWS', 'Nginx'],
  },
];

export const experienceEntries: ExperienceEntry[] = [
  {
    company: 'BDO India LLP',
    title: 'Technical Lead',
    period: 'April 2022 – Present',
    location: 'Ahmedabad, Gujarat, India',
    responsibilities: [
      'Lead a team of five developers and provide technical guidance.',
      'Lead architecture and full-stack development for enterprise Direct and Indirect Tax Compliance and Private Client Services platforms.',
      'Own technical design, code and PR reviews, performance optimization, secure API development, CI/CD and production support.',
      'Design reusable components, secure APIs and maintainable application architectures.',
      'Collaborate with Business Analysts, Product Owners and QA teams.',
      'Optimize Angular applications using OnPush change detection, Angular Signals, RxJS, lazy loading and code splitting.',
      'Use AI-assisted development tools including Claude Code and ChatGPT.',
    ],
    technologies: [
      'Angular',
      'TypeScript',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Relational databases',
      'RxJS',
    ],
  },
  {
    company: 'Cygnet Infotech Pvt. Ltd.',
    title: 'Technical Lead',
    period: 'August 2020 – April 2022',
    responsibilities: [
      'Led a team and managed development workflows from requirements through delivery.',
      'Developed finance and loan-related workflows.',
      'Designed and developed enterprise tax and compliance applications.',
      'Worked with Angular, TypeScript, Node.js, Express.js, PostgreSQL and MySQL.',
      'Worked with AWS Lambda, EC2 and S3.',
    ],
    technologies: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'MySQL', 'AWS'],
  },
  {
    company: 'Solution Analysts Pvt. Ltd.',
    title: 'Senior Software Engineer',
    period: 'March 2015 – August 2020',
    responsibilities: [
      'Developed enterprise Direct Tax Compliance and regulatory applications.',
      'Built responsive Angular applications using TypeScript, Angular Material and RxJS.',
      'Led and mentored a team of four developers.',
      'Worked with Node.js, Express.js, MongoDB and AWS.',
      'Collaborated with clients, business analysts, product owners and QA teams.',
    ],
    technologies: [
      'Angular',
      'TypeScript',
      'Angular Material',
      'RxJS',
      'Node.js',
      'MongoDB',
      'AWS',
    ],
  },
  {
    company: 'Viteb Solutions (Intuz) Pvt. Ltd.',
    title: 'Senior PHP Developer',
    period: 'September 2014 – March 2015',
    responsibilities: [
      'Developed PHP and Magento web applications.',
      'Worked with MySQL, AJAX and JavaScript.',
      'Developed Magento extensions.',
    ],
    technologies: ['PHP', 'Magento', 'MySQL', 'AJAX', 'JavaScript'],
  },
  {
    company: 'KlixMedia Pvt. Ltd.',
    title: 'PHP Developer',
    period: 'September 2013 – May 2014',
    responsibilities: [
      'Developed WordPress and Magento applications.',
      'Worked on CMS and e-commerce solutions using PHP, MySQL, AJAX and JavaScript.',
    ],
    technologies: ['PHP', 'WordPress', 'Magento', 'MySQL', 'AJAX', 'JavaScript'],
  },
  {
    company: 'Pronix Technologies Pvt. Ltd.',
    title: 'Junior Software Engineer',
    period: 'June 2011 – August 2013',
    responsibilities: [
      'Developed PHP-based web applications and e-commerce solutions.',
      'Worked with Joomla, Smarty, Zen Cart, Magento and WordPress.',
      'Handled client requirements and application development.',
    ],
    technologies: ['PHP', 'Joomla', 'Smarty', 'Zen Cart', 'Magento', 'WordPress'],
  },
  {
    company: 'Infoware India Pvt. Ltd.',
    title: 'Junior PHP Developer',
    period: 'August 2010 – May 2011',
    responsibilities: [
      'Developed applications using Core PHP, WordPress, MySQL, AJAX and JavaScript.',
      'Worked on Moodle-based learning management services for the GTU website.',
      'Developed an online examination form using jQuery.',
    ],
    technologies: ['Core PHP', 'WordPress', 'MySQL', 'Moodle', 'AJAX', 'JavaScript', 'jQuery'],
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    title: 'Talk To Tucker',
    descriptor: 'Real Estate Web Application',
    url: 'https://www.talktotucker.com/',
    role: 'Full Stack Developer',
    duration: '1 year',
    teamSize: '5',
    summary:
      'A real estate application with third-party data synchronization and image handling workflows.',
    technologies: ['Angular 6', 'Node.js', 'MongoDB', 'AWS S3', 'Lambda', 'SES', 'Elasticsearch'],
    highlights: [
      'Integrated Bootstrap themes with Angular.',
      'Implemented third-party data synchronization pipelines.',
      'Designed backend REST APIs.',
      'Implemented AWS Lambda for automated image resizing and direct S3 uploads.',
    ],
  },
  {
    title: 'Truven Health Analytics (IBM)',
    descriptor: 'Healthcare Mobile Application',
    role: 'Tech Lead',
    duration: '10 months',
    teamSize: '3',
    summary:
      'A cross-platform hybrid healthcare application designed to support offline use and data synchronization.',
    technologies: ['PhoneGap', 'AngularJS', 'Bootstrap', 'iOS', 'Android', 'Windows'],
    highlights: [
      'Led the engineering team in delivering cross-platform hybrid mobile applications.',
      'Designed local device storage mechanisms.',
      'Implemented offline-first data synchronization.',
      'Managed frontend application architecture.',
    ],
  },
  {
    title: 'iDonate.ie',
    descriptor: 'Online Fundraising & Donation Platform',
    url: 'https://www.idonate.ie/',
    role: 'Full Stack Developer',
    duration: '2 years',
    summary: 'An online fundraising and donation platform with multi-channel donation workflows.',
    technologies: ['PHP', 'WordPress', 'JavaScript', 'jQuery', 'AJAX', 'HTML5', 'CSS3'],
    highlights: [
      'Developed multi-channel donation workflows.',
      'Built custom WordPress plugins.',
      'Integrated social donation applications.',
      'Managed client communication and technical delivery.',
    ],
  },
];

export const upworkProfileUrl = 'https://www.upwork.com/freelancers/~017d3eba6500b191c8';
export const freelancerReviewUrl =
  'https://www.freelancer.com/u/jalayoza?review_context_id=17003776&review_type=project&sb=t';

export const socialProfiles = [
  { label: 'LinkedIn', shortLabel: 'in', url: 'https://linkedin.com/in/jalay-oza-475b0227' },
  { label: 'GitHub', shortLabel: 'GH', url: 'https://github.com/jalayoza90' },
  {
    label: 'Upwork',
    shortLabel: 'Up',
    url: upworkProfileUrl,
  },
];

export const personalWebsites = [
  { label: 'Blogger', url: 'https://www.blogger.com/profile/10716653070174993005' },
  { label: 'WordPress', url: 'https://jalayoza.wordpress.com/' },
  { label: 'Personal website', url: 'https://jalayoza.wixsite.com/jalay-oza' },
];
