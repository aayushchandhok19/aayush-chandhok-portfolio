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
  {
    id: 'insightforge',
    name: 'InsightForge',
    category: 'Business Performance & Decision Intelligence Platform',
    projectType: 'Personal Project',
    liveUrl: 'https://insightforge-ten.vercel.app/',
    githubUrl: 'https://github.com/aayushchandhok19/InsightForge',
    summary:
      'InsightForge is a business intelligence and operational analytics platform designed to turn raw sales, inventory, supply chain, customer, HR and fulfillment datasets into evidence-based diagnostics, validated forecasts, scenario simulations and executive reports.',
    detailedOverview:
      'Built as a personal analytics platform focused on operational decision-making, InsightForge ingests CSV, XLSX and XLS spreadsheets, audits data quality while keeping original files immutable, and computes dynamic metrics across six business domains. It also supports chronological 80/20 validated forecasting, interactive what-if scenario modeling and structured exports for Power BI and Excel.',
    objectives: [
      'Transform raw operational spreadsheets (CSV, XLSX, XLS) into structured, evidence-based business diagnostics.',
      'Audit missing cells, duplicates, inconsistent casing and IQR outliers while preserving original uploaded files.',
      'Evaluate forecasting models with chronological 80/20 validation reporting MAE, RMSE, MAPE and R².',
      'Generate practical executive deliverables including Power BI Star Schema tables, Excel formula workbooks and PDF reports.',
    ],
    keyFeatures: [
      'Six analytics modules: Sales & Revenue Ops, Inventory (ABC/XYZ & DIO), Supply Chain (OTIF), Customer Retention (RFM), HR & Operations, and Predictive Scenarios.',
      'Business Problem Solver that validates dataset columns first and calculates root-cause breakdowns without fabricating missing data.',
      'Forecasting and analytics suite covering chronological 80/20 validation, OLS regression, logistic churn risk and K-Means clustering.',
      'Exports covering 5 Power BI Star Schema blueprints (Power Query M & DAX), 10-sheet Excel workbooks with live formulas and 15-section management PDFs.',
    ],
    highlights: [
      'Business Performance & Decision Intelligence',
      'Data Quality Auditing & Cleaning',
      'Sales, Inventory & Supply Chain Analytics',
      'Customer Retention & RFM Analysis',
      'Validated Demand Forecasting (80/20 Split)',
      'Power BI & Excel Report Exports',
    ],
    verifiedTechnologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'Recharts',
      'Express',
      'PostgreSQL',
      'ExcelJS & SheetJS',
      'jsPDF',
      'PapaParse',
      'GitHub (Source Control)',
      'Vercel (Deployment)',
    ],
    indicators: [
      'Sales & Revenue',
      'Inventory',
      'Supply Chain',
      'Customer Retention',
      'HR & Operations',
      'Demand Forecasting',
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
