'use client';
import React from 'react'
import ProjectShowcase from './ProjectShowcase';
import { IconType } from 'react-icons';
import { SiExpress, SiGoogle, SiMongodb, SiReact, SiSocketdotio } from 'react-icons/si';
import { Button } from './ui/button';
import Link from 'next/link';

interface Project {
  id: number;
  title: string;
  description: string;
  github: string;
  image: string;
  link: string;
  tech: {
    icon: IconType;
    name: string;
    color: string;
  }[];
};

function FeaturedProjects() {
  const Featuredprojects: Project[] = [
    {
      id: 1,
      title: "Codox",
      description: "A real-time collaborative coding platform for interactive learning, teamwork, and faster development together.",
      image: "https://res.cloudinary.com/dlnzbkyit/image/upload/v1766610542/wmremove-transformed_2_i2xkni.png",
      github: 'https://github.com/Akarsh-Kumar-Jha/Codox',
      link: 'https://codoox.netlify.app/',
      tech: [
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
        { name: "Express", icon: SiExpress, color: "#ffffff" },
        { name: "Socket.IO", icon: SiSocketdotio, color: "#010101" },
      ],
    },
    {
      id: 2,
      title: "Satvik AI",
      description: "An AI-powered vegetarian diet planner for personalized meal recommendations, lifestyle tracking, and mindful nutrition.",
      image: "https://res.cloudinary.com/dlnzbkyit/image/upload/v1766613050/Gemini_Generated_Image_ffokcpffokcpffok_sf8cd8.jpg",
      github: 'https://github.com/Akarsh-Kumar-Jha/Satvik-Ai',
      link: 'https://satvikai.netlify.app/',
      tech: [
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
        { name: "Express", icon: SiExpress, color: "#ffffff" },
        { name: "Gemini AI", icon: SiGoogle, color: "#4285F4" },
      ],
    },
  ];

  return (
    <div id='projects' className='min-h-[calc(100vh-4rem)] max-sm:min-h-[calc(100svh-4.5rem)] md:min-h-[calc(100vh-4.5rem)] desktop:min-h-[calc(100svh-5rem)] w-full flex flex-col justify-center items-center py-4 md:py-5 desktop:py-8 gap-y-3.5 md:gap-y-4 desktop:gap-y-5 wide-desktop:gap-y-7'>
      <h2 className='text-xl sm:text-2xl md:text-2xl desktop:text-[clamp(1.875rem,2vw,2.25rem)] font-bold text-foreground text-left self-start border-b-2 border-border pb-1 md:pb-1.5 desktop:pb-2 mb-1 md:mb-5 desktop:mb-0 wide-desktop:text-[2.5rem]'>
        <span className='text-foreground/60'>Featured</span> Projects
      </h2>
      <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-4 desktop:gap-5 justify-items-stretch items-stretch'>
        {Featuredprojects.map((project: Project) => {
          return (
            <ProjectShowcase key={project.id} project={project} />
          )
        })}
      </div>
      <div className='mt-2.5 md:mt-3 desktop:mt-0'>
        <Link href='/projects'>
          <Button className='bg-primary border-2 border-border cursor-pointer hover:scale-95 hover:bg-accent text-black font-semibold text-xs md:text-xs desktop:text-sm wide-desktop:text-base wide-desktop:h-11 px-4 py-2 desktop:px-5 rounded-xl desktop:rounded-2xl'>
            See More Projects...
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default FeaturedProjects;
