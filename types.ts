import React from 'react';

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  image?: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  details?: string;
  location?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
  icon: React.ReactNode;
}