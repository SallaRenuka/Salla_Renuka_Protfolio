export type CertificateFileType = 'pdf' | 'image';

export interface UploadedCertificate {
  /** Unique identifier used for React keys */
  id: string;
  /** Certificate display title */
  title: string;
  /** Issuing organization name */
  issuer: string;
  /** Completion date or period as shown on the certificate */
  date: string;
  /** Path inside public/certificates/ — e.g. '/certificates/my-cert.pdf' */
  fileUrl: string;
  /** 'pdf' opens in a new tab; 'image' shows preview + full-size lightbox */
  type: CertificateFileType;
  /** Optional custom filename used when downloading */
  downloadName?: string;
}

/**
 * Individual certificate files stored inside public/certificates/.
 * PDFs open in a new browser tab; images show a high-quality preview
 * with a full-size viewer and download button.
 */
export const UPLOADED_CERTIFICATES: readonly UploadedCertificate[] = [
  {
    id: 'iit-tirupati-research-internship',
    title: 'Research Internship Certificate',
    issuer: 'Indian Institute of Technology (IIT) Tirupati',
    date: 'January 10 – March 10, 2026',
    fileUrl: '/certificates/iit-tirupati-research-internship.pdf',
    type: 'pdf',
    downloadName: 'Salla_Renuka_IIT_Tirupati_Internship_Certificate.pdf',
  },
  {
    id: 'google-student-ambassador-2026',
    title: 'Google Student Ambassador Program 2026 – Certificate of Participation (Semester 1)',
    issuer: 'Google Student Ambassador Program · Ping Network',
    date: 'November 04, 2026',
    fileUrl: '/certificates/google-student-ambassador-2026.pdf',
    type: 'pdf',
    downloadName: 'Salla_Renuka_Google_Student_Ambassador_2026.pdf',
  },
  {
    id: 'business-sustainable-development-nptel',
    title: 'Business and Sustainable Development',
    issuer: 'NPTEL, Indian Institute of Technology Bombay (via SWAYAM)',
    date: 'August–September 2026',
    fileUrl: '/certificates/business-sustainable-development-nptel.pdf',
    type: 'pdf',
    downloadName: 'Salla_Renuka_NPTEL_Business_Sustainable_Development.pdf',
  },
  {
    id: 'corporate-social-responsibility-nptel',
    title: 'Corporate Social Responsibility',
    issuer: 'NPTEL, Indian Institute of Technology Kharagpur (via SWAYAM)',
    date: 'July–September 2025',
    fileUrl: '/certificates/corporate-social-responsibility-nptel.pdf',
    type: 'pdf',
    downloadName: 'Salla_Renuka_NPTEL_CSR.pdf',
  },
  {
    id: 'introduction-to-generative-ai-studio',
    title: 'Introduction to Generative AI Studio',
    issuer: 'Simplilearn SkillUp (Powered by Google Cloud)',
    date: 'August 30, 2025',
    fileUrl: '/certificates/introduction-to-generative-ai-studio.png',
    type: 'image',
    downloadName: 'Salla_Renuka_Introduction_to_Generative_AI_Studio.png',
  },
  {
    id: 'artificial-intelligence-beginners-guide',
    title: 'Artificial Intelligence Beginners Guide',
    issuer: 'Simplilearn SkillUp',
    date: 'August 26, 2025',
    fileUrl: '/certificates/artificial-intelligence-beginners-guide.png',
    type: 'image',
    downloadName: 'Salla_Renuka_Artificial_Intelligence_Beginners_Guide.png',
  },
  {
    id: 'python-mastery-udemy',
    title: 'Python Mastery for Beginners',
    issuer: 'Udemy (The Kiran Academy)',
    date: 'August 16, 2025',
    fileUrl: '/certificates/python-mastery-udemy.pdf',
    type: 'pdf',
    downloadName: 'Salla_Renuka_Python_Mastery_Udemy.pdf',
  },
];

export interface ResumeCertification {
  name: string;
  issuer: string;
  date: string;
}

/**
 * Additional text-only certifications (if any without uploaded files).
 */
export const RESUME_CERTIFICATIONS: readonly ResumeCertification[] = [];
