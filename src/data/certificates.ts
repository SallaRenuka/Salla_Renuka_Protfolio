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
 * =====================================================================
 * CENTRAL CERTIFICATE GALLERY DATA
 * =====================================================================
 * To display a real certificate on your website:
 *   1. Place the PDF or image file inside: public/certificates/
 *   2. Add a matching entry to UPLOADED_CERTIFICATES below.
 *
 * Example PDF entry:
 * {
 *   id: 'iit-tirupati-research-internship',
 *   title: 'Research Internship Certificate',
 *   issuer: 'Indian Institute of Technology (IIT) Tirupati',
 *   date: 'March 2026',
 *   fileUrl: '/certificates/iit-tirupati-research-internship.pdf',
 *   type: 'pdf',
 * },
 *
 * Example Image entry:
 * {
 *   id: 'python-udemy',
 *   title: 'Python Programming',
 *   issuer: 'Udemy',
 *   date: '2025',
 *   fileUrl: '/certificates/python-udemy.png',
 *   type: 'image',
 * },
 * =====================================================================
 */
export const UPLOADED_CERTIFICATES: readonly UploadedCertificate[] = [];

export interface ResumeCertification {
  name: string;
  issuer: string;
  date: string;
}

/**
 * Verified certifications recorded on Salla Renuka's uploaded resume.
 * Displayed cleanly as a credential record until matching PDF/image files
 * are placed in public/certificates/ and added to UPLOADED_CERTIFICATES above.
 */
export const RESUME_CERTIFICATIONS: readonly ResumeCertification[] = [
  {
    name: 'Research Internship Certificate',
    issuer: 'Indian Institute of Technology (IIT) Tirupati',
    date: '2026',
  },
  {
    name: 'Business and Sustainable Development',
    issuer: 'NPTEL, IIT Bombay via SWAYAM',
    date: 'August–September 2026',
  },
  {
    name: 'C Programming',
    issuer: 'Udemy',
    date: '2026',
  },
  {
    name: 'C++ Programming',
    issuer: 'Udemy',
    date: '2026',
  },
  {
    name: 'Corporate Social Responsibility',
    issuer: 'NPTEL, IIT Kharagpur via SWAYAM',
    date: 'July–September 2025',
  },
  {
    name: 'Python Programming',
    issuer: 'Udemy',
    date: '2025',
  },
];
