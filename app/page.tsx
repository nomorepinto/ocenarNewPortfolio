"use client";

import IntroBanner from "./components/IntroBanner";
import ProjectCarousel from "./components/ProjectCarousel";

// Data as provided by USER_REQUEST
const myTechnologies = [
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Bootstrap CSS", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "Django", category: "Backend" },
  { name: "Supabase", category: "Backend" },
  { name: "Alibaba Cloud", category: "Technologies" },
  { name: "Git", category: "Technologies" }
] as const;

const portfolioItems = [
  {
    title: "MGC E-commerce Website",
    url: "https://mgc-ecom-website.vercel.app/",
    description: "A modern e-commerce interface with complete ordering capabilities. I pioneered the development of the product selling part of our organization.",
    techStack: ["Bootstrap", "JQuery", "Javascript", "Supabase"],
    contribution: "Full Stack",
    isLive: true,
    height: "h-96"
  },
  {
    title: "Pasig Onebiz",
    url: "https://pasig-onebiz.vercel.app/",
    description: "A modern solution to long process needed to procure business permits in the Philippines, narrowed down to Pasig City for scope with AI OCR ID recognition for faster input of data.",
    techStack: ["HTML", "CSS", "JavaScript", "Express.js", "Node.js"],
    contribution: "Full Stack",
    isLive: false,
    statusText: "Archived (Front-end only hosted)"
  },
  {
    title: "TekoLingo",
    url: "https://tekolingofrontend.vercel.app/",
    description: "An AI-enhanced cybersecurity LMS Integration, utilizing Qwen AI for adaptive text lessons and gamified scam simulations, to empower children and seniors against manipulation and online threats.",
    techStack: ["React Native", "Expo", "Django", "Alibaba Cloud: Qwen-Flash"],
    contribution: "Backend",
    isLive: false,
    statusText: "Archived (Front-end only hosted)"
  },
  {
    title: "Classic Project Management System",
    url: "https://neco-price-comparison-app.vercel.app/",
    description: "A modern project management system with the ability to log invoices and change prices of items. Integrates a fuzzy search and a pdf generator/viewer for project summaries. The project is actually an electron app, here is the frontend version.",
    techStack: ["React", "Tailwind CSS", "Electron", "Node.js"],
    contribution: "Full Stack",
    isLive: false,
    statusText: "Archived (Front-end only hosted)"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen text-foreground selection:bg-tokyo-blue/30 selection:text-tokyo-cyan overflow-x-hidden">
      <IntroBanner />

      <div className="container mx-auto px-4 py-20 min-h-screen flex flex-col items-center justify-center text-center">

        {/* Header Section */}
        <div className="mb-5 space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-tokyo-purple tracking-widest uppercase opacity-80">
            My Websites
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-tokyo-blue to-transparent mx-auto rounded-full"></div>
        </div>

        {/* Carousel Section */}
        <div className="w-full">
          <ProjectCarousel items={portfolioItems} allTech={[...myTechnologies]} />
        </div>
      </div>
    </main>
  );
}
