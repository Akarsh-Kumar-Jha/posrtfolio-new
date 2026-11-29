'use client';
import { profile } from "@/lib/site-profile";
import React, { useRef } from 'react'
import { motion } from 'framer-motion';
import { SiCplusplus, SiExpress, SiFramer, SiGit, SiJavascript, SiLangchain, SiMongodb, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si';
import { TbHierarchy3 } from 'react-icons/tb';

function AboutMe() {
    const constraintsRef = useRef<HTMLDivElement>(null);
    return (
        <section id='about' className='min-h-[calc(100vh-4rem)] max-sm:min-h-[calc(100svh-4.5rem)] md:min-h-[calc(100vh-4.5rem)] desktop:min-h-[calc(100svh-5rem)] w-full flex flex-col justify-center items-center gap-y-3.5 md:gap-y-5 desktop:gap-y-6 wide-desktop:gap-y-8 py-4 md:py-6 desktop:py-8'>
            <h2 className='text-xl sm:text-2xl md:text-3xl desktop:text-[clamp(1.875rem,2vw,2.25rem)] wide-desktop:text-[2.5rem] font-bold text-foreground text-left self-start border-b-2 border-border pb-1 md:pb-1.5 desktop:pb-2'>
                <span className='text-foreground/60'>About</span> MySelf
            </h2>
            
            <div className='w-full flex flex-col-reverse md:flex-row justify-between items-center gap-4 md:gap-x-6 desktop:gap-x-6'>
                <div className='font-sans w-full md:w-[68%] desktop:min-w-0 desktop:flex-1 text-xs sm:text-sm md:text-base desktop:text-lg wide-desktop:text-xl font-medium tracking-normal leading-relaxed text-left text-foreground'>
                    I&apos;m currently working as an AI Engineer Trainee, building AI-powered applications and scalable software solutions. I specialize in full-stack development with React, Next.js, Node.js, and databases, along with AI technologies like LangChain and LangGraph. I enjoy solving real-world problems and turning ideas into impactful products.
                </div>
                <motion.div 
                    whileHover={{ scale: 1.05, transition: { duration: 0.3 } }} 
                    transition={{ duration: 1 }} 
                    className='w-28 sm:w-32 md:w-44 desktop:w-[clamp(11rem,12vw,14rem)] wide-desktop:w-64 p-1.5 md:p-2 flex justify-center items-center bg-card rounded-2xl shrink-0'
                >
                    <img className='w-full rounded-2xl border-2 border-border object-cover aspect-square' src={profile.image} alt="Portrait of Akarsh Jha" />
                </motion.div>
            </div>

            <div className='w-full flex flex-col justify-evenly items-start gap-y-2.5 md:gap-y-3.5 desktop:gap-y-3.5'>
                <h2 className='text-sm sm:text-base md:text-xl desktop:text-xl wide-desktop:text-2xl font-semibold text-left text-foreground border-b-2 border-border pb-0.5 md:pb-1 desktop:pb-1'>Skills and Technologies</h2>
                <div 
                    style={{ userSelect: "none" }} 
                    ref={constraintsRef} 
                    className='w-full flex flex-row flex-wrap justify-center md:justify-start items-center gap-1.5 sm:gap-2 md:gap-2.5 p-2.5 md:p-3.5 desktop:p-4 wide-desktop:p-5 bg-card border-2 border-border rounded-2xl overflow-hidden'
                >
                    {[
                        { name: "React", icon: SiReact, color: "#61DAFB", link: "https://react.dev/" },
                        { name: "Next.js", icon: SiNextdotjs, color: "#EEEEEE", link: "https://nextjs.org/" },
                        { name: "Node.js", icon: SiNodedotjs, color: "#3C873A", link: "https://nodejs.org/en/" },
                        { name: "MongoDB", icon: SiMongodb, color: "#47A248", link: "https://www.mongodb.com/" },
                        { name: "Express", icon: SiExpress, color: "#ffffff", link: "https://expressjs.com/" },
                        { name: "Python", icon: SiPython, color: "#3776AB", link: "https://www.python.org/" },
                        { name: "LangChain", icon: SiLangchain, color: "#000000", link: "https://python.langchain.com/" },
                        { name: "LangGraph", icon: TbHierarchy3, color: "#FF5722", link: "https://langchain-ai.github.io/langgraph/" },
                        { name: "PostgreSQL", icon: SiPostgresql, color: "#336791", link: "https://www.postgresql.org/" },
                        { name: "C++", icon: SiCplusplus, color: "#00599C", link: "https://www.cplusplus.com/" },
                        { name: "Git", icon: SiGit, color: "#F05032", link: "https://git-scm.com/" },
                        { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38B2AC", link: "https://tailwindcss.com/" },
                        { name: "Framer Motion", icon: SiFramer, color: "#fff312", link: "https://www.framer.com/motion/" },
                        { name: "TypeScript", icon: SiTypescript, color: "#007acc", link: "https://www.typescriptlang.org/" },
                        { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
                    ].map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <motion.button 
                                drag 
                                whileDrag={{ scale: 1.1, boxShadow: "0px 10px 20px rgba(0,0,0,0.2)" }} 
                                dragConstraints={constraintsRef}
                                transition={{stiffness:100}}
                                key={index}
                                className='bg-card hover:scale-95 border-2 cursor-pointer hover:bg-card/90 border-border px-2 md:px-3.5 desktop:px-3 py-1 md:py-1.5 desktop:py-1.5 wide-desktop:py-2 rounded-lg md:rounded-xl desktop:rounded-2xl flex flex-row justify-center items-center gap-x-1.5 md:gap-x-2'
                            >
                                <Icon style={{ color: item.color }} className="text-xs md:text-base shrink-0" />
                                <h2 className='text-[10px] md:text-sm wide-desktop:text-base font-semibold text-foreground whitespace-nowrap'>{item.name}</h2>
                            </motion.button>
                        )
                    })}
                </div>
            </div>
        </section>
    )
};

export default AboutMe;
