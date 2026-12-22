# Certificates Folder

Place your actual certificate files (`.pdf`, `.png`, `.jpg`, `.jpeg`, `.webp`) in this folder.

## How to Display a Certificate on Your Portfolio

1. Copy your certificate file into this folder, for example:
   - `public/certificates/iit-tirupati-internship.pdf`
   - `public/certificates/python-udemy.png`
2. Open `src/data/certificates.ts` and add an entry to the `UPLOADED_CERTIFICATES` array:

```ts
{
  id: 'iit-tirupati-internship',
  title: 'Research Internship Certificate',
  issuer: 'Indian Institute of Technology (IIT) Tirupati',
  date: 'March 2026',
  fileUrl: '/certificates/iit-tirupati-internship.pdf',
  type: 'pdf', // use 'pdf' or 'image'
},
```

No component code changes are required — the **Certifications** section automatically updates, renders PDF open/download buttons or high-quality image previews with a full-size lightbox, and includes everything in your Vercel production build.
