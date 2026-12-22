# Salla Renuka — AI & ML Developer Portfolio

Modern midnight-navy & electric-blue personal portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, grounded strictly in Salla Renuka's resume.

## Sections

- **Hero** — Name, degree, Sandip University, interactive neural-network canvas, AI/ML visual overview card, CTAs, and social links
- **About Me** — Background, technical focus, and key academic stats
- **Technical Skills** — Languages, AI & ML, Deep Learning & Computer Vision, Web Development, Databases, Developer Tools, Coursework, and Currently Learning
- **Internship** — Dedicated IIT Tirupati Research Internship section
- **Education** — Dedicated Education section highlighting **9.23 CGPA (4 Semesters)**, Senior Secondary (`96.3%`), and SSC (`88.8%`)
- **Projects** — HybridRAG and BloodMitra with Problem Solved, Key Features, tech stack, and verified GitHub / Live Demo links
- **Certifications** — Dynamic gallery supporting manually uploaded PDF and image certificates (`public/certificates/` + `src/data/certificates.ts`) plus resume-verified credentials
- **Achievements** — Academic Excellence (Top 5 in CSE AI & ML branch), IIT Tirupati Research Internship, Google Student Ambassador (2026), and University Club Participation
- **Contact** — Direct links and validated form with Web3Forms support + Gmail draft fallback

## Adding Your Certificates

1. Copy your actual PDF or image files (`.pdf`, `.png`, `.jpg`, `.jpeg`, `.webp`) into `public/certificates/`.
2. Register each file inside `UPLOADED_CERTIFICATES` in `src/data/certificates.ts`.
3. Rebuild or redeploy — PDFs open in a new tab with a download button, and images show previews with a full-size lightbox and download button.

## Local Development & Build

```bash
npm install
npm run dev
npm run build
```

## Deploying to Vercel via GitHub

1. Initialize Git inside this folder (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio deployment"
   git branch -M main
   ```
2. Create a new repository on GitHub (e.g., `salla-renuka-portfolio`) and push:
   ```bash
   git remote add origin https://github.com/SallaRenuka/<repo-name>.git
   git push -u origin main
   ```
3. Go to [vercel.com/new](https://vercel.com/new), import the GitHub repository, and click **Deploy**.
   - Vercel automatically detects Vite (`vercel.json` is pre-configured: `npm run build` → `dist`).
4. *(Optional)* To receive contact form messages directly without opening Gmail:
   - Create a free access key at [web3forms.com](https://web3forms.com) for `renuyadavsalla7@gmail.com`.
   - Add `VITE_WEB3FORMS_KEY` under **Project Settings → Environment Variables** in Vercel, then redeploy.
