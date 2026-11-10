'use client';
import React from "react";
import { motion } from "framer-motion";
import { IconType } from "react-icons";
import { Button } from "./ui/button";
import { FaGithub } from "react-icons/fa";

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
};

function ProjectShowcase({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      onClick={() => window.open(project.link, '_blank')}
      className="group font-serif cursor-pointer h-[520px] md:h-[530px] lg:h-[550px] xl:h-[570px] w-full sm:w-80 md:w-full rounded-2xl bg-card border-2 border-border overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-shadow"
    >
      <div className="h-48 md:h-48 lg:h-52 shrink-0 w-full overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className="h-full w-full object-cover"
          src={project.image}
          alt={project.title}
        />
      </div>

      <div className="flex-1 w-full px-4 py-4 sm:px-4 sm:py-3 md:px-5 md:py-4 lg:px-6 lg:py-5 flex flex-col">
        <h2 className="text-xl sm:text-2xl lg:text-2xl xl:text-3xl font-semibold tracking-tight line-clamp-1">
          {project.title}
        </h2>

        <p className="text-sm md:text-sm lg:text-base text-foreground/70 mt-2 md:mt-2.5 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        <div className="mt-auto pt-4">
          <h3 className="text-base sm:text-lg lg:text-xl font-semibold border-b border-border pb-1 mb-3">
            Tech Used
          </h3>

          <div className="flex flex-wrap gap-3.5 sm:gap-x-4.5 gap-y-2.5 items-center">
            {project.tech.map((tech, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === project.tech.length - 1;
              const alignmentClass = isFirst
                ? "left-0 translate-x-0"
                : isLast
                ? "right-0 left-auto translate-x-0"
                : "left-1/2 -translate-x-1/2";

              return (
                <div
                  key={idx}
                  className="relative group/icon cursor-pointer"
                >
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <tech.icon
                      style={{ color: tech.color }}
                      className="text-xl sm:text-2xl lg:text-3xl"
                    />
                  </motion.div>

                  <span
                    className={`hidden sm:block pointer-events-none absolute bottom-full mb-2 ${alignmentClass}
                    scale-0 group-hover/icon:scale-100 opacity-0 group-hover/icon:opacity-100
                    transition-all duration-200 z-30
                    bg-popover text-popover-foreground border border-border px-2.5 py-1 rounded-md text-xs font-sans font-medium whitespace-nowrap shadow-lg`}
                  >
                    {tech.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-4 pt-0 mt-auto shrink-0">
        <Button 
          onClick={(e) => {
            e.stopPropagation();
            window.open(project.github || project.link, '_blank');
          }} 
          className="w-full bg-secondary hover:bg-accent cursor-pointer border-2 border-border text-foreground dark:text-black font-semibold text-sm md:text-base py-2.5 md:py-3 rounded-xl"
        >
          <FaGithub className="text-base md:text-lg" /> Repository
        </Button>
      </div>
    </motion.div>
  );
}

export default ProjectShowcase;
