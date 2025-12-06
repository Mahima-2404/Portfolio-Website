import React from 'react';
import { Database, Code, BarChart3, Globe, BrainCircuit } from 'lucide-react';
import { Project, Education, SkillCategory } from './types';

export const RESUME_DATA = {
  name: "Mahima Ghosh",
  title: "Aspiring Data Analyst & Developer",
  summary: "Looking to start my career with a reputed firm driven by technology so that I can enhance my knowledge and skills to give my best for the growth of the company.",
  contact: {
    email: "mahima05bablr@xime.org",
    phone: "+91 93300 15807",
    location: "Electronic City, Bangalore, India"
  },
  socials: {
    linkedin: "#",
    github: "#"
  }
};

export const PROJECTS: Project[] = [
  {
    title: "Sales Performance Dashboard",
    description: "Developed an interactive dashboard using Power BI, Excel, and DAX to analyze over 10,000 retail transactions. Examined sales, profit, and discount trends to identify revenue drivers. Delivered insights that highlighted under-performing segments.",
    techStack: ["Power BI", "Excel", "DAX"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Competitor Intelligence Dashboard",
    description: "Automated data collection using Python (BeautifulSoup, pandas) to scrape pricing and rating data for 200+ skincare products. Analyzed trends to uncover market gaps and pricing opportunities.",
    techStack: ["Python", "BeautifulSoup", "Pandas", "Power BI"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
  },
  {
    title: "AI-Powered Content Ideation",
    description: "Built a Python-based dashboard that scraped social and search data to identify trending topics using NLP and LLM APIs. Automated trend summarization, reducing manual research time by 70%.",
    techStack: ["Python", "OpenAI API", "Ollama", "Streamlit", "NLP"],
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2565&auto=format&fit=crop"
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "PGDM",
    institution: "XIME Bangalore",
    year: "2025 - Present",
    location: "Bangalore"
  },
  {
    degree: "BCA",
    institution: "Techno India, Hooghly",
    year: "2022 - 2025",
    details: "CGPA - 8.01",
    location: "Hooghly, West Bengal"
  },
  {
    degree: "12th Grade, WBCHSE",
    institution: "KBNSM, Chandannagar",
    year: "2022",
    details: "65%"
  },
  {
    degree: "10th Grade, WBBSE",
    institution: "St. Anthony's School, Chandannagar",
    year: "2020",
    details: "81%"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages & Core",
    skills: ["Python", "SQL", "English (Professional)", "Bengali", "Hindi"],
    icon: <Code className="w-6 h-6" />
  },
  {
    category: "Data Analysis",
    skills: ["Exploratory Data Analysis", "Excel", "Web Scraping (bs4)", "Pandas"],
    icon: <BarChart3 className="w-6 h-6" />
  },
  {
    category: "Visualization",
    skills: ["PowerBI", "Tableau", "Matplotlib", "Seaborn"],
    icon: <Database className="w-6 h-6" />
  },
  {
    category: "AI & APIs",
    skills: ["OpenAI API", "Ollama API", "LLMs", "NLP"],
    icon: <BrainCircuit className="w-6 h-6" />
  }
];

export const CERTIFICATES = [
  "IBM Data Analyst Professional Certificate",
  "Contributor - GirlScript Summer of Code (GSSoC)"
];
