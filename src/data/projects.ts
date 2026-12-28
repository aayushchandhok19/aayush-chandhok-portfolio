export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  projectType: string;
  liveUrl?: string;
  githubUrl?: string;
  summary: string;
  detailedOverview: string;
  objectives: string[];
  keyFeatures: string[];
  highlights: string[];
  verifiedTechnologies: string[];
  indicators: string[];
  screenshots: ProjectScreenshot[];
}

export interface UpcomingProjectTrack {
  id: string;
  title: string;
  focus: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'corpnexa',
    name: 'CorpNexa',
    category: 'Finance Analytics Web Application',
    projectType: 'Personal Project',
    liveUrl: 'https://corp-nexa.vercel.app',
    githubUrl: 'https://github.com/aayushchandhok19/CorpNEXA',
    summary:
      'CorpNexa is a finance analytics web application concept designed to help users explore company-level business and financial information. The project focuses on important business indicators such as revenue, profit and loss, sales, expenses and fixed versus variable costs.',
    detailedOverview:
      'Developed as a personal project at the intersection of finance and technology, CorpNexa provides a structured concept for exploring company-level business and financial information. The product is organised around foundational business indicators—revenue, profit and loss, sales, expenses and fixed versus variable costs—so users can review core financial dimensions in one place.',
    objectives: [
      'Design a structured web application concept for exploring company-level business and financial information.',
      'Organise the experience around practical indicators including revenue, profit and loss, sales and expenses.',
      'Highlight the distinction between fixed and variable costs to support business cost analysis.',
      'Manage source code and public deployment using standard version-control and hosting workflows.',
    ],
    keyFeatures: [
      'Company-level business and financial information view.',
      'Structured focus on revenue and sales indicators.',
      'Profit and loss overview alignment.',
      'Expense tracking perspective covering fixed versus variable costs.',
    ],
    highlights: [
      'Finance Analytics',
      'Company-Level Business Information',
      'Financial Performance Indicators',
      'Revenue Analysis',
      'Expense Analysis',
      'Business-Oriented Technology Development',
    ],
    // Only technologies/platforms explicitly verified on the resume are listed here.
    verifiedTechnologies: ['GitHub (Source Control)', 'Vercel (Deployment)'],
    indicators: [
      'Revenue',
      'Profit & Loss',
      'Sales',
      'Expenses',
      'Fixed vs. Variable Costs',
    ],
    // Add verified application screenshots under /public/assets/ and list them here.
    screenshots: [],
  },
];

export const UPCOMING_PROJECT_TRACKS: UpcomingProjectTrack[] = [
  {
    id: 'business-analytics',
    title: 'Business Analytics Projects',
    focus: 'Structured case analyses linking operational questions to evidence-based recommendations.',
  },
  {
    id: 'power-bi',
    title: 'Power BI Dashboards',
    focus: 'Interactive reporting views built for clear executive and operational tracking.',
  },
  {
    id: 'python-data',
    title: 'Python Data Analysis Projects',
    focus: 'Exploratory analysis and data cleaning notebooks built with Python and Pandas.',
  },
  {
    id: 'sql-projects',
    title: 'SQL Projects',
    focus: 'Relational querying exercises focused on business and transactional datasets.',
  },
  {
    id: 'financial-analysis',
    title: 'Financial Analysis Projects',
    focus: 'Practical studies covering revenue, cost structure, margins and financial records.',
  },
  {
    id: 'ai-business-solutions',
    title: 'AI-Based Business Solutions',
    focus: 'Applied workflow concepts combining business context with prompt engineering.',
  },
];
