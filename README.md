# Wahyu Suseno — Personal Portfolio

Personal portfolio website for **Wahyu Suseno**, showcasing projects, technical skills, certifications, and background across **Junior DevOps Engineer**, **Site Reliability Engineer (SRE)**, **Cloud Infrastructure**, and **IT Operations** roles.

## Overview

The site serves as a central profile and CV hub featuring:
- **Hero & Summary** with downloadable role-specific CVs (DevOps/SRE and IT Support)
- **Tech Stack** organized by Cloud & IaC, Containers & CI/CD, OS & Scripting, and Networking & Web Servers
- **Projects** highlighting hands-on cloud, automation, and infrastructure work
- **Certifications & Education** including verified credentials and language proficiency
- **Contact Links** for LinkedIn and GitHub

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Deployment:** [Vercel](https://vercel.com/)

## Project Structure

```text
├── public/               # Static assets (profile photo, tech/badge images, downloadable PDF CVs)
└── src/
    ├── app/              # Next.js App Router pages, global styles, layout, and Open Graph image
    ├── components/       # UI sections (Navbar, HeroSummary, TechStack, Projects, Certifications, Education, ContactsFooter)
    └── data/
        └── cv.ts         # Structured portfolio content and CV metadata
```

## Local Development

### Prerequisites

- Node.js 20+ and `npm`

### Setup & Commands

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. Create a production build:
   ```bash
   npm run build
   ```
