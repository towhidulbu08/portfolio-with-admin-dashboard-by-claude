import { PrismaClient, ServiceKind, SkillCategory } from "@prisma/client";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
dotenv.config();

const prisma = new PrismaClient();

async function main() {
  // --- Admin user -----------------------------------------------------
  const adminEmail = process.env.ADMIN_EMAIL || "you@example.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "change-this-password";
  const hashed = await bcrypt.hash(adminPassword, 10);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: hashed,
      name: "Site Admin",
    },
  });

  // --- Profile ----------------------------------------------------------
  await prisma.profile.deleteMany();
  await prisma.profile.create({
    data: {
      fullName: "Your Name",
      title: "Full Stack Developer (JavaScript / TypeScript)",
      tagline: "I build fast, typed, production-ready web apps end to end.",
      heroIntro:
        "whoami\n> full-stack developer shipping React/Next.js front ends and Node/Express APIs, backed by PostgreSQL and MongoDB. Comfortable owning a feature from schema to deploy.",
      aboutCurrent:
        "Currently building full-stack products with Next.js and Prisma, focused on clean API design, type safety end-to-end, and shipping fast without breaking things.",
      aboutFuture:
        "Next up: going deeper on system design and DevOps, and contributing more to open source tooling in the React/Next ecosystem.",
      avatarUrl: "",
      resumeUrl: "",
      email: "you@example.com",
      phone: "+880 1XXXXXXXXX",
      whatsapp: "+880 1XXXXXXXXX",
      location: "Dhaka, Bangladesh",
      githubUrl: "https://github.com/yourhandle",
      linkedinUrl: "https://linkedin.com/in/yourhandle",
      twitterUrl: "",
      websiteUrl: "",
      yearsExperience: 2,
    },
  });

  // --- Skills -------------------------------------------------------------
  await prisma.skill.deleteMany();
  const skills: {
    name: string;
    icon: string;
    category: SkillCategory;
    level: number;
    order: number;
  }[] = [
    {
      name: "JavaScript",
      icon: "javascript",
      category: "LANGUAGE",
      level: 90,
      order: 1,
    },
    {
      name: "TypeScript",
      icon: "typescript",
      category: "LANGUAGE",
      level: 85,
      order: 2,
    },
    { name: "React", icon: "react", category: "FRONTEND", level: 90, order: 3 },
    {
      name: "Next.js",
      icon: "nextjs",
      category: "FRONTEND",
      level: 88,
      order: 4,
    },
    { name: "Redux", icon: "redux", category: "FRONTEND", level: 75, order: 5 },
    {
      name: "RTK Query",
      icon: "redux",
      category: "FRONTEND",
      level: 75,
      order: 6,
    },
    {
      name: "TanStack Query",
      icon: "reactquery",
      category: "FRONTEND",
      level: 80,
      order: 7,
    },
    { name: "HTML5", icon: "html5", category: "FRONTEND", level: 95, order: 8 },
    { name: "CSS3", icon: "css3", category: "FRONTEND", level: 90, order: 9 },
    {
      name: "Tailwind CSS",
      icon: "tailwindcss",
      category: "FRONTEND",
      level: 92,
      order: 10,
    },
    {
      name: "Node.js",
      icon: "nodejs",
      category: "BACKEND",
      level: 85,
      order: 11,
    },
    {
      name: "Express",
      icon: "express",
      category: "BACKEND",
      level: 85,
      order: 12,
    },
    {
      name: "JWT",
      icon: "jsonwebtokens",
      category: "BACKEND",
      level: 80,
      order: 13,
    },
    {
      name: "Prisma",
      icon: "prisma",
      category: "DATABASE",
      level: 82,
      order: 14,
    },
    {
      name: "PostgreSQL",
      icon: "postgresql",
      category: "DATABASE",
      level: 80,
      order: 15,
    },
    {
      name: "MongoDB",
      icon: "mongodb",
      category: "DATABASE",
      level: 78,
      order: 16,
    },
    { name: "Git", icon: "git", category: "TOOLING", level: 90, order: 17 },
    {
      name: "GitHub",
      icon: "github",
      category: "TOOLING",
      level: 90,
      order: 18,
    },
    {
      name: "Postman",
      icon: "postman",
      category: "TOOLING",
      level: 85,
      order: 19,
    },
    {
      name: "Vercel",
      icon: "vercel",
      category: "TOOLING",
      level: 85,
      order: 20,
    },
    {
      name: "VS Code",
      icon: "vscode",
      category: "TOOLING",
      level: 95,
      order: 21,
    },
  ];
  await prisma.skill.createMany({ data: skills });

  // --- Experience -----------------------------------------------------
  await prisma.experience.deleteMany();
  await prisma.experience.create({
    data: {
      role: "Full Stack Developer",
      organization: "Company Name",
      location: "Remote",
      startDate: new Date("2024-01-01"),
      endDate: null,
      description:
        "Own features end to end across a Next.js/Node stack: API design, database schema, and the React UI that ships to production.",
      metrics: [
        "Cut average API response time by 35%",
        "Shipped 12+ production features across 2 client products",
        "Reduced onboarding time for new devs from 2 weeks to 3 days",
      ],
      techStack: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      order: 1,
    },
  });

  // --- Education ------------------------------------------------------
  await prisma.education.deleteMany();
  await prisma.education.create({
    data: {
      degree: "B.Sc. in Computer Science & Engineering",
      institution: "Your University",
      location: "Dhaka, Bangladesh",
      startDate: new Date("2020-01-01"),
      endDate: new Date("2024-01-01"),
      description:
        "Focused on web technologies, databases, and software engineering.",
      order: 1,
    },
  });

  // --- Certificates -----------------------------------------------------
  await prisma.certificate.deleteMany();
  await prisma.certificate.create({
    data: {
      title: "Full Stack Web Development",
      issuer: "Programming Hero",
      issueDate: new Date("2023-06-01"),
      credentialId: "CERT-000000",
      credentialUrl: "https://example.com/verify/CERT-000000",
      order: 1,
    },
  });

  // --- Services -------------------------------------------------------
  await prisma.service.deleteMany();
  await prisma.service.createMany({
    data: [
      {
        title: "Full Stack Development",
        description:
          "End-to-end web apps: database schema, REST/GraphQL APIs, and React/Next.js front ends.",
        icon: "layers",
        kind: ServiceKind.FULLSTACK,
        order: 1,
      },
      {
        title: "Custom Code & Integrations",
        description:
          "Feature builds, third-party API integrations, performance fixes, and bug triage.",
        icon: "code-2",
        kind: ServiceKind.CODE,
        order: 2,
      },
      {
        title: "UI Implementation & Design Systems",
        description:
          "Pixel-accurate UI builds from Figma, responsive layouts, and reusable component libraries.",
        icon: "palette",
        kind: ServiceKind.DESIGN,
        order: 3,
      },
    ],
  });

  // --- Projects ---------------------------------------------------------
  await prisma.project.deleteMany();
  await prisma.project.createMany({
    data: [
      {
        slug: "project-one",
        title: "Project One",
        summary: "A short one-line summary of what this project does.",
        details:
          "Describe the problem this project solves, your role, key technical decisions, and the outcome. Replace this with your real project write-up from the admin dashboard.",
        coverImageUrl:
          "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
        gallery: [],
        techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
        liveUrl: "",
        sourceUrl: "",
        featured: true,
        status: "live",
        order: 1,
      },
      {
        slug: "project-two",
        title: "Project Two",
        summary: "A short one-line summary of what this project does.",
        details:
          "Describe the problem this project solves, your role, key technical decisions, and the outcome. Replace this with your real project write-up from the admin dashboard.",
        coverImageUrl:
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80",
        gallery: [],
        techStack: ["React", "Node.js", "Express", "MongoDB"],
        liveUrl: "",
        sourceUrl: "",
        featured: true,
        status: "live",
        order: 2,
      },
    ],
  });

  console.log("Seed complete. Admin login:", adminEmail);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
