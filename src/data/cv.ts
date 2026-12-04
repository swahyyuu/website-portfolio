export interface CvDownloadOption {
  label: string;
  roleLabel: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface HeroData {
  name: string;
  headline: string;
  rolesEyebrow: string;
  location: string;
  summary: string;
  profileImage: string;
  badgeId: string;
  badgeSubtitle: string;
  cvDownloads: CvDownloadOption[];
}

export interface SkillItem {
  name: string;
  glyph: string;
  iconPath?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  shortName: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  badgePath: string;
  verifyUrl?: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
  ieltsVerifyUrl?: string;
}

export interface EducationData {
  degree: string;
  institution: string;
  graduationYear: string;
  gpa: string;
  photoPath: string;
  languages: LanguageItem[];
}

export interface ContactItem {
  platform: "LinkedIn" | "GitHub";
  url: string;
  badgePath: string;
}

export interface PortfolioData {
  hero: HeroData;
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  education: EducationData;
  contacts: ContactItem[];
}

export const cvData: PortfolioData = {
  hero: {
    name: "Wahyu Suseno",
    headline: "Hi, I'm Wahyu Suseno",
    rolesEyebrow:
      "Junior DevOps Engineer | Site Reliability Engineer (SRE) | Cloud Infrastructure | IT Support",
    location: "Jakarta, Indonesia",
    summary:
      "Information Systems graduate and Google IT Support Certified specialist targeting Junior DevOps Engineer, Site Reliability Engineer (SRE), and IT Operations roles. Skilled in cloud infrastructure and CI/CD automation (AWS, Terraform, Packer, Docker, Jenkins) alongside Linux/Windows administration, TCP/IP networking, NGINX/Apache, and Bash/Python scripting. Analytical troubleshooter committed to high-availability deployments, system uptime, and reliable technical support.",
    profileImage: "/images/profile.jpg",
    badgeId: "WS-2026",
    badgeSubtitle: "Junior DevOps & Cloud Engineer",
    cvDownloads: [
      {
        label: "Download CV (PDF)",
        roleLabel: "DevOps & SRE Roles",
        href: "/cv/CV-Wahyu-Suseno.pdf",
        variant: "primary",
      },
      {
        label: "Download CV (PDF)",
        roleLabel: "IT Support Roles",
        href: "/cv/CV-Wahyu-Suseno-IT-Support.pdf",
        variant: "secondary",
      },
    ],
  },
  skillCategories: [
    {
      id: "cloud-iac",
      name: "Cloud & Infrastructure as Code (IaC)",
      shortName: "Cloud & IaC",
      skills: [
        { name: "AWS (EC2, VPC, ELB, AMI)", glyph: "AWS", iconPath: "/images/tech/aws.png" },
        { name: "Terraform", glyph: "TF", iconPath: "/images/tech/terraform.png" },
        { name: "Packer", glyph: "PKR", iconPath: "/images/tech/packer.png" },
      ],
    },
    {
      id: "containers-cicd",
      name: "Containers & CI/CD",
      shortName: "Containers & CI/CD",
      skills: [
        { name: "Docker", glyph: "DKR", iconPath: "/images/tech/docker.webp" },
        { name: "Docker Swarm", glyph: "SWM", iconPath: "/images/tech/docker-swarm.png" },
        { name: "Jenkins", glyph: "JNK", iconPath: "/images/tech/jenkins.webp" },
        { name: "Kubernetes", glyph: "K8s", iconPath: "/images/tech/kubernetes.webp" },
      ],
    },
    {
      id: "os-scripting",
      name: "Operating Systems & Scripting",
      shortName: "OS & Scripting",
      skills: [
        { name: "Linux (Ubuntu)", glyph: "LNX", iconPath: "/images/tech/linux.png" },
        { name: "Bash Scripting", glyph: "SH" },
        { name: "Python", glyph: "PY", iconPath: "/images/tech/python.jpg" },
      ],
    },
    {
      id: "networking-web",
      name: "Networking & Web Servers",
      shortName: "Networking & Web",
      skills: [
        { name: "NGINX", glyph: "NGX", iconPath: "/images/tech/nginx.jpg" },
        { name: "HTTP/Reverse Proxy", glyph: "HTTP" },
        { name: "TCP/IP Networking", glyph: "TCP" },
      ],
    },
    {
      id: "databases-backend",
      name: "Databases & Backend",
      shortName: "Databases & Backend",
      skills: [
        { name: "SQL", glyph: "SQL", iconPath: "/images/tech/sql.jpg" },
        { name: "NoSQL (MongoDB)", glyph: "MDB", iconPath: "/images/tech/mongodb.png" },
        { name: "Node.js", glyph: "NODE", iconPath: "/images/tech/nodejs.webp" },
        { name: "Express.js", glyph: "EXP", iconPath: "/images/tech/expressjs.webp" },
        { name: "Git", glyph: "GIT", iconPath: "/images/tech/git.png" },
      ],
    },
  ],
  projects: [
    {
      title: "Automated CI/CD Pipeline on AWS",
      description:
        "Built an automated Jenkins CI/CD pipeline with Packer golden AMIs, Terraform EC2 Launch Templates, and a Classic Load Balancer",
      techStack: ["AWS (EC2, ELB)", "Jenkins", "Docker", "Terraform", "Packer"],
      githubUrl: "https://github.com/swahyyuu/ci-cd-jenkins",
    },
    {
      title: "AWS Multi-Tier Web Proxy Infrastructure",
      description:
        "Provisioned AWS compute and networking with Terraform and Packer golden AMIs, configuring NGINX reverse proxy in front of Apache via Bash",
      techStack: ["AWS", "Terraform", "Packer", "NGINX", "Apache", "Bash"],
      githubUrl: "https://github.com/swahyyuu/terraform-aws-instance",
    },
    {
      title: "High-Availability Container Cluster with Docker Swarm",
      description:
        "Containerized a Node.js and Express.js backend service with a custom Dockerfile and deployed multi-replica Docker Swarm services",
      techStack: ["Docker", "Docker Swarm", "Node.js", "Express.js"],
      githubUrl: "https://github.com/swahyyuu/simple-docker-node",
    },
  ],
  certifications: [
    {
      title: "Backend Engineering Path",
      issuer: "Generasi GIGIH 2.0 by Yayasan Anak Bangsa Bisa & GoTo",
      date: "Feb - Jul 2022",
      badgePath: "/images/badges/gigih.svg",
    },
    {
      title: "AWS Academy Graduate Cloud Architecting",
      issuer: "Amazon Web Services (AWS)",
      badgePath: "/images/badges/aws-ca.png",
      verifyUrl:
        "https://www.credly.com/badges/1ac5713f-edd1-4bed-a5b8-d9309fcaeaca/public_url",
    },
    {
      title: "AWS Academy Graduate Cloud Foundations",
      issuer: "Amazon Web Services (AWS)",
      badgePath: "/images/badges/aws-cf.png",
      verifyUrl:
        "https://www.credly.com/badges/2fc5b933-c234-4dd3-8eff-1c298d07f821/public_url",
    },
    {
      title: "Google IT Support Professional Certificate",
      issuer: "Coursera",
      badgePath: "/images/badges/google-it.png",
      verifyUrl:
        "https://www.coursera.org/account/accomplishments/specialization/3BGNRCJ3PMTN",
    },
  ],
  education: {
    degree: "Bachelor's Degree in Information Systems",
    institution: "Universitas Pembangunan Nasional Veteran Jakarta",
    graduationYear: "2022",
    gpa: "3.78/4.00",
    photoPath: "/images/upnvj.png",
    languages: [
      {
        language: "Indonesian",
        proficiency: "Native",
      },
      {
        language: "English",
        proficiency: "Professional Working Proficiency, IELTS Band 6.5",
        ieltsVerifyUrl:
          "https://drive.google.com/file/d/1KZO8bwVPG8WxCcH9pZwJ8FlwDp_WrfKa/view",
      },
    ],
  },
  contacts: [
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/suseno-wahyus",
      badgePath: "/images/badges/linkedin.webp",
    },
    {
      platform: "GitHub",
      url: "https://github.com/swahyyuu",
      badgePath: "/images/badges/github.webp",
    },
  ],
};
