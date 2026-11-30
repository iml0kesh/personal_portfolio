export const PROFILE = {
  name: "Matta Lokesh",
  handle: "iaml0kesh",
  email: "iamlokeshofficial@gmail.com",
  tagline: "Cyber Security Analyst (L1) · HashiCorp Vault & Cloud Security",
  bio: "Cyber Security Analyst (L1) working hands-on with HashiCorp Vault administration, access policies, and enterprise secrets management. Outside of work, I build lightweight Python and Android tools, explore security labs, and shoot & edit visuals.",
  avatar: "images/IMG_6543.JPG",
  resumeUrl: "Lokesh_Matta_Resume.pdf",
  socials: [
    { label: "GitHub", url: "https://github.com/iml0kesh" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/iaml0kesh/" },
    { label: "Instagram", url: "https://instagram.com/iaml0kesh" },
  ],
};

export const EXPERIENCE = [
  {
    role: "Cyber Security Analyst (L1)",
    company: "Wipro",
    period: "2024 — Present",
    highlights: [
      "Manage HashiCorp Vault clusters, configuring authentication methods, secret engines, and least-privilege HCL policies.",
      "Support day-to-day secrets lifecycle operations, access provisioning, and security audits across enterprise environments.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Koneru Lakshmaiah Education Foundation",
    period: "2020 — 2024",
    detail: "8.94 CGPA",
  },
];

export const CERTIFICATIONS = [
  {
    title: "HashiCorp Certified: Vault Associate (003)",
    issuer: "HashiCorp · Credly Verified · Active",
    badge: "images/badges/vault-associate.png",
    url: "https://www.credly.com/badges/4f9e5e25-ed40-479b-971c-a4008abc0d43/public_url",
  },
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services · Credly Verified · 2022",
    badge: "images/badges/aws-saa.png",
    url: "https://www.credly.com/badges/473001dc-ab33-45db-9264-025352d0687e/public_url",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services · Credly Verified · 2022",
    badge: "images/badges/aws-cp.png",
    url: "https://www.credly.com/badges/8218a6e4-a5e9-448d-962a-0fa8de7336ba/public_url",
  },
  {
    title: "Red Hat Certified Specialist in Enterprise Application Development",
    issuer: "Red Hat · Credly Verified · 2022",
    badge: "images/badges/redhat-ead.png",
    url: "https://www.credly.com/badges/037a5830-2556-47e5-a007-7aa59b36eef0/public_url",
  },
];

export const PROJECTS = [
  {
    title: "HashiCorp Vault Onboarding Assistant",
    description:
      "Conversational RAG assistant backed by a vector database and local LLMs to help engineers navigate Vault HCL policies, auth methods, and secret engines.",
    tags: ["Python", "HashiCorp Vault", "RAG", "Local LLM"],
    github: "https://github.com/iml0kesh/vault-ai-assistant",
    live: "",
  },
  {
    title: "Vault From Zero — Engineering Lab",
    description:
      "Structured HashiCorp Vault engineering playbook and reproducible lab environment covering core concepts, auth methods, secrets engines, and policy design.",
    tags: ["HashiCorp Vault", "HCL", "Auth Methods", "Labs"],
    github: "https://github.com/iml0kesh/vault-from-zero",
    live: "",
  },
  {
    title: "SMS Expense Tracker (Android)",
    description:
      "Native Java Android app that parses transactional bank SMS alerts locally on-device to track and categorize spending completely offline.",
    tags: ["Java", "Android Studio", "Privacy-First"],
    github: "https://github.com/iml0kesh/SMSExpenseTracker",
    live: "",
  },
];

export const SKILLS = [
  {
    category: "Security & Secrets Management",
    items: [
      "HashiCorp Vault",
      "HCL Policies",
      "IAM / Access Control",
      "Nmap",
      "Wireshark",
      "Burp Suite",
    ],
  },
  {
    category: "Cloud, DevOps & Systems",
    items: ["AWS (EC2, S3, IAM)", "Linux / Kali", "Docker", "Git"],
  },
  {
    category: "Development",
    items: [
      "Python",
      "JavaScript / React",
      "Java (Android)",
      "PowerShell",
      "Bash",
    ],
  },
];

export const PERSONAL = {
  heading: "Out of Office",
  intro:
    "Away from the terminal—capturing frames, color grading, and cutting short reels.",
  videos: ["GSyi7ze4EW0"],
  photos: [
    {
      src: "images/EditingPhotos/e0.jpg",
      alt: "Misty mountain ridge",
      caption: "Mist & Ridge",
    },
    {
      src: "images/EditingPhotos/e1.JPG",
      alt: "Framed forest silhouette",
      caption: "Canopy Frame",
    },
    {
      src: "images/EditingPhotos/e2.jpg",
      alt: "Low-angle heritage concrete",
      caption: "Warm Concrete",
    },
    {
      src: "images/EditingPhotos/e3.jpg",
      alt: "Textured timber and greens",
      caption: "Timber & Greens",
    },
  ],
  interests: [
    "Color Grading",
    "Still Photography",
    "Video Editing",
    "Local LLMs",
  ],
};
