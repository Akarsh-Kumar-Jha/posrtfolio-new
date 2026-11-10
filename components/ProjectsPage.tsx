'use client';
import ProjectShowcase from '@/components/ProjectShowcase';
import React from 'react';
import { IconType } from 'react-icons';
import {
  SiExpress,
  SiGithub,
  SiGoogle,
  SiLangchain,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiZod,
} from 'react-icons/si';
import {
  TbBrain,
  TbCpu,
  TbHierarchy3,
  TbRobot,
  TbTrendingUp,
  TbWorldSearch,
} from 'react-icons/tb';

interface Project {
  id: number;
  title: string;
  subtitle?: string;
  category?: string;
  description: string;
  github?: string;
  image: string;
  link: string;
  tech: {
    icon: IconType;
    name: string;
    color: string;
  }[];
}

function ProjectsPage() {
  const Projects: Project[] = [
    {
      id: 1,
      title: 'Codox',
      description:
        'A real-time collaborative coding platform for interactive learning, teamwork, and faster development together.',
      image:
        'https://res.cloudinary.com/dlnzbkyit/image/upload/v1766610542/wmremove-transformed_2_i2xkni.png',
      github: 'https://github.com/Akarsh-Kumar-Jha/Codox',
      link: 'https://codoox.netlify.app/',
      tech: [
        { name: 'React', icon: SiReact, color: '#61DAFB' },
        { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
        { name: 'Express', icon: SiExpress, color: '#ffffff' },
        { name: 'Socket.IO', icon: SiSocketdotio, color: '#010101' },
      ],
    },
    {
      id: 2,
      title: 'Satvik AI',
      description:
        'An AI-powered vegetarian diet planner for personalized meal recommendations, lifestyle tracking, and mindful nutrition.',
      image:
        'https://res.cloudinary.com/dlnzbkyit/image/upload/v1766613050/Gemini_Generated_Image_ffokcpffokcpffok_sf8cd8.jpg',
      github: 'https://github.com/Akarsh-Kumar-Jha/Satvik-Ai',
      link: 'https://satvikai.netlify.app/',
      tech: [
        { name: 'React', icon: SiReact, color: '#61DAFB' },
        { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
        { name: 'Express', icon: SiExpress, color: '#ffffff' },
        { name: 'Gemini AI', icon: SiGoogle, color: '#4285F4' },
      ],
    },
    {
      id: 3,
      title: 'StratiX',
      subtitle: 'AI Business Strategy Engine',
      category: 'AI / Multi-Agent Systems',
      description:
        'A multi-agent AI system that transforms business ideas into actionable strategies through specialized agents and real-time web research.',
      image:
        'https://res.cloudinary.com/dlnzbkyit/image/upload/v1792170544/StratiX_AI_Strategy_Dashboard_mfpzfu.png',
      github: 'https://github.com/Akarsh-Kumar-Jha/Stratix',
      link: 'https://stratix.akarshjha.in/',
      tech: [
        { name: 'LangGraph', icon: TbHierarchy3, color: '#FF5722' },
        { name: 'AI Agents', icon: TbRobot, color: '#38BDF8' },
        { name: 'Web Search', icon: TbWorldSearch, color: '#10B981' },
      ],
    },
    {
      id: 4,
      title: 'SignalAI',
      subtitle: 'AI News Intelligence Platform',
      category: 'AI / News Intelligence',
      description:
        'An AI-powered platform that analyzes multiple sources to identify important signals, emerging trends, and meaningful developments.',
      image:
        'https://res.cloudinary.com/dlnzbkyit/image/upload/v1792170544/Signal_AI_News_Intelligence_Mockup_za2iz5.png',
      github: 'https://github.com/Akarsh-Kumar-Jha/Signal',
      link: 'https://signalai.akarshjha.in/',
      tech: [
        { name: 'AI Research', icon: TbBrain, color: '#EC4899' },
        { name: 'Web Search', icon: TbWorldSearch, color: '#10B981' },
        { name: 'Trend Analysis', icon: TbTrendingUp, color: '#F59E0B' },
      ],
    },
    {
      id: 5,
      title: 'RepoLens',
      description:
        'An AI-powered GitHub repository analyzer that inspects codebase architecture, implementation, and code quality using multi-step analysis.',
      image:
        'https://res.cloudinary.com/dlnzbkyit/image/upload/v1787218599/ChatGPT_Image_Aug_20_2026_03_06_29_PM_iqe5vh.png',
      github: 'https://github.com/Akarsh-Kumar-Jha/gitReport',
      link: 'https://repolens.akarshjha.in/',
      tech: [
        { name: 'LangGraph', icon: TbHierarchy3, color: '#FF5722' },
        { name: 'LangChain', icon: SiLangchain, color: '#2DD4BF' },
        { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
        { name: 'GitHub MCP', icon: SiGithub, color: '#ffffff' },
        { name: 'Groq', icon: TbCpu, color: '#F05023' },
        { name: 'Zod', icon: SiZod, color: '#3E67B1' },
      ],
    },
    {
      id: 6,
      title: 'BugWala',
      description:
        'An AI-powered resume analysis platform that identifies ATS issues, missing skills, weak projects, and grammar mistakes to build stronger resumes.',
      image:
        'https://res.cloudinary.com/dlnzbkyit/image/upload/v1787217532/bugwala_showcase_lxs2wa.png',
      github: 'https://github.com/Akarsh-Kumar-Jha/bugwala',
      link: 'https://www.bugwala.in/',
      tech: [
        { name: 'React', icon: SiReact, color: '#61DAFB' },
        { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
        { name: 'Express.js', icon: SiExpress, color: '#ffffff' },
        { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
        { name: 'LangChain', icon: SiLangchain, color: '#2DD4BF' },
        { name: 'Gemini AI', icon: SiGoogle, color: '#4285F4' },
      ],
    },
    {
      id: 7,
      title: 'Tasko',
      description:
        'A full-stack task manager featuring JWT authentication, Redis caching, and AI-driven subtask generation.',
      image:
        'https://res.cloudinary.com/dlnzbkyit/image/upload/v1766617071/Gemini_Generated_Image_fz1iw2fz1iw2fz1i_ivo7ok.jpg',
      github: 'https://github.com/Akarsh-Kumar-Jha/Tasko',
      link: 'https://taasko.netlify.app/',
      tech: [
        { name: 'React', icon: SiReact, color: '#61DAFB' },
        { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
        { name: 'Express', icon: SiExpress, color: '#ffffff' },
      ],
    },
    {
      id: 8,
      title: 'CartPlus',
      description:
        'An e-commerce frontend built with dynamic product listings, interactive shopping cart, and clean responsive design.',
      image:
        'https://res.cloudinary.com/dlnzbkyit/image/upload/v1766617397/Gemini_Generated_Image_qbs2xzqbs2xzqbs2_ks2wke.jpg',
      github: 'https://github.com/Akarsh-Kumar-Jha/CartPlus',
      link: 'https://caartplus.netlify.app/',
      tech: [
        { name: 'React', icon: SiReact, color: '#61DAFB' },
        { name: 'Tailwind Css', icon: SiTailwindcss, color: '#61DAFB' },
      ],
    },
  ];

  return (
    <div className='min-h-[75vh] w-full flex flex-col justify-start items-center gap-y-5 desktop:gap-y-8 py-8 desktop:py-14'>
      <h2 className='text-center text-2xl sm:text-3xl md:text-4xl desktop:text-5xl font-semibold text-foreground border-b-2 border-border pb-1 desktop:pb-2'>
        Projects
      </h2>
      <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-5 desktop:gap-8 mt-5 desktop:mt-8 mb-5 justify-items-stretch items-stretch'>
        {Projects.map((project: Project) => (
          <ProjectShowcase key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default ProjectsPage;