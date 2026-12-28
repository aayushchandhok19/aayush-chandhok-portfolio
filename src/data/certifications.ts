export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  organisation?: string;
  duration?: string;
  date?: string;
  /** Optional relative path to an original certificate image or PDF placed in /public/assets/ */
  documentUrl?: string;
  /** Optional official verification link, populated only when verified */
  verificationUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'wadhwani-life-skills',
    index: '01',
    title: 'Life Skills (Jeevan Kaushal) 2.0 – Basic Level',
    organisation: 'Wadhwani Foundation',
    duration: '60 Hours',
    date: 'November 2026',
  },
  {
    id: 'google-analytics',
    index: '02',
    title: 'Google Analytics',
    date: '2026',
  },
  {
    id: 'infosys-data-visualization',
    index: '03',
    title: 'Data Visualization – Certificate of Appreciation/Participation',
    organisation: 'Infosys Springboard (CAP)',
  },
  {
    id: 'ibm-ai-explorer',
    index: '04',
    title: 'AI Explorer',
    organisation: 'IBM SkillsBuild',
  },
  {
    id: 'edulync-ai-workshop',
    index: '05',
    title: 'AI Workshop – Certificate of Internship',
    organisation: 'EduLync',
  },
  {
    id: 'nism-certification',
    index: '06',
    title: 'NISM Certification',
  },
  {
    id: 'microsoft-excel',
    index: '07',
    title: 'Microsoft Excel Certification',
  },
  {
    id: 'nism-academic-achievement',
    index: '08',
    title: 'NISM Academic Achievement Award',
  },
];
