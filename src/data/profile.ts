export interface NavItem {
  id: string;
  label: string;
}

export interface BrandPillar {
  index: string;
  title: string;
  description: string;
}

export interface SnapshotItem {
  label: string;
  value: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  tenureNote: string;
  sector: string;
  summary: string;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  index: string;
  degree: string;
  institution?: string;
  collaboration?: string;
  statusOrYear: string;
  performance?: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  skills: string[];
}

export interface AchievementItem {
  id: string;
  rankLabel: string;
  title: string;
  date: string;
  description: string;
  notes: string[];
  certificateUrl?: string;
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
}

export const RESUME_ASSET_PATH =
  '/assets/aistudio/262100890035_Aayush_Chandhok_MBA_BA_IBM_9a2ae109.pdf';
export const RESUME_DOWNLOAD_FILENAME = 'Aayush_Chandhok_Resume.pdf';

export const PROFILE_PHOTO_PATH =
  '/assets/aistudio/Aayush_Chandhok__117254.jpg_5afd6c17.jpeg';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const PERSONAL_INFO = {
  fullName: 'Aayush Chandhok',
  initials: 'AC',
  roleHeadline: 'Aspiring Business Analyst',
  identityLine: 'MBA Business Analytics | Finance | Data Analytics',
  identificationLine:
    'MBA Business Analytics · CGC University Mohali · IBM Collaboration',
  heroIntroduction:
    'I am an MBA Business Analytics candidate with a commerce background and approximately 3.5 years of practical accounting experience. I am developing my capabilities in business analytics, financial analysis, data visualisation and technology-driven business solutions. I aim to combine financial understanding with analytical thinking to support smarter business decisions.',
  positioningStatement:
    'Combining Business Understanding, Financial Knowledge and Analytical Thinking to Create Data-Driven Business Solutions.',
  location: 'Punjab, India',
  phoneDisplay: '+91 6284846548',
  phoneHref: 'tel:+916284846548',
  email: 'aayushchandhok19@gmail.com',
  emailHref: 'mailto:aayushchandhok19@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/aayush-chandhok-87a337335',
  githubUrl: 'https://github.com/aayushchandhok19',
  closingStatement:
    "Let's connect and explore opportunities to create something meaningful through business, finance and technology.",
  avatarUrl: PROFILE_PHOTO_PATH,
  avatarAlt: 'Professional portrait of Aayush Chandhok in a navy business suit',
};

export const BRAND_PILLARS: BrandPillar[] = [
  {
    index: '01',
    title: 'Business',
    description:
      'Understanding business operations, business research, structured problem-solving and informed decision-making.',
  },
  {
    index: '02',
    title: 'Finance',
    description:
      'Practical accounting experience, financial concepts, organised financial records and business performance understanding.',
  },
  {
    index: '03',
    title: 'Technology',
    description:
      'Developing capabilities in Excel, Python, Pandas, Power BI, data analysis, visualisation and AI-assisted solutions.',
  },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'I am currently pursuing an MBA in Business Analytics at CGC University Mohali in collaboration with IBM. I hold a Bachelor of Commerce degree and have approximately 3.5 years of practical experience in accounting operations within the pharmaceutical sector.',
  'My professional experience has helped me develop an understanding of financial documentation, invoice processing, accounting records, ledger maintenance, inventory tracking and bank statement review.',
  'With an interest in business and technology, I am expanding my knowledge into business analytics, financial analysis, data interpretation and data visualisation.',
  'I am developing practical skills in Microsoft Excel, Python, Pandas and Power BI, while also exploring AI-assisted research, prompt engineering and technology-based problem-solving.',
  'I am particularly interested in understanding how businesses operate, analysing financial and operational information, identifying meaningful insights and supporting data-driven decisions.',
  'My objective is to build a career where business understanding, finance and analytics work together to create measurable professional value.',
];

export const ABOUT_SNAPSHOTS: SnapshotItem[] = [
  {
    label: 'Education snapshot',
    value: 'MBA – Business Analytics (MBA BA IBM)',
    detail: 'CGC University Mohali, in collaboration with IBM · B.Com (2026, 70%+)',
  },
  {
    label: 'Experience snapshot',
    value: 'Accountant · Harjit Pharma',
    detail: 'October 2021 – April 2025 · Approx. 3.5 years in accounting operations',
  },
  {
    label: 'Technology interests',
    value: 'Analytics & AI-assisted workflows',
    detail: 'Microsoft Excel, Python, Pandas, Power BI, prompt engineering and Claude AI',
  },
  {
    label: 'Career direction',
    value: 'Business, finance & analytics',
    detail: 'Entry-level opportunities in business analysis, financial analysis, data analytics and finance operations',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'harjit-pharma',
    company: 'Harjit Pharma',
    role: 'Accountant',
    duration: 'October 2021 – April 2025',
    tenureNote: 'Approx. 3.5 years',
    sector: 'Pharmaceutical sector',
    summary:
      'Worked in accounting operations within the pharmaceutical sector, supporting financial documentation, transaction records, inventory tracking and routine account monitoring.',
    responsibilities: [
      'Prepared and processed purchase invoices and sales invoices, supporting accurate and timely transaction documentation.',
      'Maintained accounting records and ledgers to keep financial transactions organised and accessible.',
      'Managed inventory records and supported stock tracking through regular record maintenance.',
      'Reviewed bank statements and checked transactions as part of routine account monitoring and reconciliation support.',
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'mba-ba-ibm',
    index: '01',
    degree: 'MBA – Business Analytics (MBA BA IBM)',
    institution: 'CGC University Mohali',
    collaboration: 'In collaboration with IBM',
    statusOrYear: 'Currently Pursuing',
  },
  {
    id: 'bcom',
    index: '02',
    degree: 'Bachelor of Commerce (B.Com)',
    statusOrYear: 'Completed 2026',
    performance: '70%+',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'accounting-finance',
    index: '01',
    title: 'Accounting & Finance',
    shortLabel: 'Accounting & Finance',
    skills: [
      'Purchase and Sales Invoicing',
      'Ledger Maintenance',
      'Accounting Records',
      'Bank Statement Review',
      'Inventory Management',
      'Financial Concepts',
    ],
  },
  {
    id: 'data-technology',
    index: '02',
    title: 'Data & Technology',
    shortLabel: 'Data & Tech',
    skills: [
      'Microsoft Excel',
      'Python Fundamentals',
      'Pandas Fundamentals',
      'Power BI',
      'Data Analysis',
      'Data Cleaning',
      'Data Interpretation',
      'Data Visualisation',
    ],
  },
  {
    id: 'business-professional',
    index: '03',
    title: 'Business & Professional Skills',
    shortLabel: 'Business',
    skills: [
      'Analytical Thinking',
      'Problem-Solving',
      'Business Research',
      'Attention to Detail',
      'Teamwork',
      'Adaptability',
      'Communication',
    ],
  },
  {
    id: 'ai-productivity',
    index: '04',
    title: 'AI & Productivity',
    shortLabel: 'AI & Productivity',
    skills: [
      'Prompt Engineering',
      'Claude AI',
      'AI-Assisted Research',
      'AI-Assisted Presentation Development',
    ],
  },
];

export const FEATURED_ACHIEVEMENT: AchievementItem = {
  id: 'prompt-engineering-hackathon',
  rankLabel: '3rd Rank',
  title: 'University-Level Prompt Engineering AI Hackathon',
  date: 'October 2026',
  description:
    'Secured 3rd rank in a university-level Prompt Engineering AI Hackathon open to participants across academic streams. Collaborated on developing an AI-based solution to the given problem and presented the proposed solution using Claude AI.',
  notes: [
    'Open to participants across academic streams',
    'Collaborative AI-based solution',
    'Presented using Claude AI',
  ],
  // Add your verified certificate image or PDF path under /public/assets/ when ready.
  certificateUrl: undefined,
};

export const CAREER_INTERESTS: InterestItem[] = [
  {
    id: 'business-analysis',
    title: 'Business Analysis',
    description:
      'Translating business requirements and operational context into clear, structured insights for decision-makers.',
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description:
      'Cleaning, examining and interpreting datasets to identify practical patterns using Excel, Python and Pandas.',
  },
  {
    id: 'financial-analysis',
    title: 'Financial Analysis',
    description:
      'Applying accounting and commerce foundations to review revenue, expenses and overall financial performance.',
  },
  {
    id: 'banking',
    title: 'Banking',
    description:
      'Supporting structured financial processes, transaction accuracy and disciplined analytical evaluation.',
  },
  {
    id: 'finance-operations',
    title: 'Finance Operations',
    description:
      'Strengthening day-to-day financial documentation, ledger accuracy, inventory records and routine monitoring.',
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence',
    description:
      'Organising business and financial indicators into clear visual reporting that supports ongoing oversight.',
  },
];

export const INTERESTS_INTRO =
  'I am interested in professional opportunities where business understanding, financial knowledge and analytical capabilities come together to solve business problems and support informed decision-making.';
