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
      className="group font-serif cursor-pointer h-[420px] md:h-[430px] desktop:h-auto desktop:min-h-[400px] wide-desktop:min-h-[clamp(30rem,61svh,34rem)] w-full sm:w-80 md:w-full rounded-2xl bg-card border-2 border-border overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-shadow"
    >
      <div className="h-36 md:h-36 desktop:h-[clamp(9rem,23svh,11rem)] wide-desktop:h-[clamp(13rem,28svh,16rem)] shrink-0 w-full overflow-hidden border-b-2 border-border">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className="h-full w-full object-cover"
          src={project.image}
          alt={project.title}
        />
      </div>

      <div className="flex-1 w-full p-3.5 md:p-4 desktop:p-4 wide-desktop:p-5 flex flex-col">
        <h2 className="text-base sm:text-lg md:text-xl wide-desktop:text-2xl font-semibold tracking-tight line-clamp-1">
          {project.title}
        </h2>

        <p className="text-xs md:text-sm wide-desktop:text-[1.0625rem] text-foreground/70 mt-1 md:mt-1.5 desktop:mt-2 leading-relaxed line-clamp-2 md:line-clamp-3 desktop:line-clamp-3">
          {project.description}
        </p>

        <div className="mt-auto pt-2 desktop:pt-3">
          <h3 className="text-xs sm:text-sm md:text-sm desktop:text-base wide-desktop:text-lg font-semibold border-b border-border pb-0.5 md:pb-1 desktop:pb-1 mb-1.5 md:mb-2 desktop:mb-3">
            Tech Used
          </h3>

          <div className="flex flex-wrap gap-2.5 sm:gap-x-3 gap-y-1.5 md:gap-2.5 desktop:gap-3 items-center">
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
                      className="text-lg md:text-xl desktop:text-2xl wide-desktop:text-[1.625rem]"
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

      <div className="p-3.5 md:p-4 desktop:p-4 wide-desktop:px-5 wide-desktop:pb-5 pt-0 mt-auto shrink-0">
        <Button 
          onClick={(e) => {
            e.stopPropagation();
            window.open(project.github || project.link, '_blank');
          }} 
          className="w-full bg-secondary hover:bg-accent cursor-pointer border-2 border-border text-foreground dark:text-black font-semibold text-xs md:text-sm py-1.5 md:py-2 wide-desktop:min-h-11 wide-desktop:text-base rounded-xl flex items-center justify-center gap-2"
        >
          <FaGithub className="text-xs md:text-sm desktop:text-lg" /> Repository
        </Button>
      </div>
    </motion.div>
  );
}

export default ProjectShowcase;
